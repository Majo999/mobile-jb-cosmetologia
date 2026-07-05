import React from 'react';
import { Modal, StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller, FieldValues, SubmitHandler } from 'react-hook-form';
import { AnimatePresence, MotiView } from 'moti';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

import { theme } from "@/constants/theme";
import { useRequest } from '@/hooks/useRequest';
import { Input } from '@/components';
import { InputRadio } from '@/components/InputRadio';
import { SelectAtom } from '@/components/Select';
import { ThemedText } from '@/components/ThemedText';
import { router } from 'expo-router';
import 'react-native-reanimated';
import { validations } from '@/utils/form-validations';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Option {
    label: string;
    value: string;
    Icon?: React.ComponentType<any>;
}

interface DocumentTypeOption {
    label: string;
    value: string;
}

interface Inputs {
    tipo: string;
    identificacion: string;
    nombre: string;
    tipoDocumento?: DocumentTypeOption;
    nombreContacto?: string;
    email: string;
    telefono: string;
}

const options: Option[] = [
    { label: 'Persona natural', value: 'Persona', Icon: MaterialIcons },
    { label: 'Empresa', value: 'Empresa', Icon: Ionicons },
];

const inputsLabel = {
    Empresa: { name: 'Nombre de la empresa', document: 'NIT' },
    Persona: { name: 'Nombre', document: 'Número de cédula' },
};

const documentTypeOptions: DocumentTypeOption[] = [
    { label: 'Cédula de ciudadanía', value: 'CC' },
    { label: 'Cédula de extranjería', value: 'CE' },
];

export default function NewProvider() {
    const { control, handleSubmit, formState: { errors }, watch } = useForm<Inputs>({
        defaultValues: { tipo: options[0].value },
    });
    const { request, isLoading, error } = useRequest();

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const token = await AsyncStorage.getItem("token")
        request({
            url: '/proveedores',
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                ...data,
                nombreContacto: data.tipo === 'Persona' ? data.nombre : data.nombreContacto,
                tipoDocumento: data.tipo === 'Persona' ? data.tipoDocumento?.value : 'NIT',
            },
            cb: () => {
                router.push("/dashboard/proveedores")
            },
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollViewContent}
                style={styles.scrollView}
            >
                <ThemedText style={styles.title} size='medium' type='bold'>Crear nuevo proveedor</ThemedText>
                <ThemedText style={styles.subtitle} gray type='medium' size='semi_small'>Proporciona la información del nuevo proveedor</ThemedText>

                <InputRadio control={control} name="tipo" tabs={options} label="Tipo de proveedor" />

                {watch("tipo") === "Persona" && (
                    <SelectAtom
                        control={control}
                        name={"tipoDocumento"}
                        options={documentTypeOptions}
                        label={"Tipo de documento"}
                        defaultValue={documentTypeOptions[0]}
                    />
                )}


                <Input
                    borderStyle
                    numeric
                    control={control}
                    name="identificacion"
                    label={inputsLabel[watch("tipo")].document}
                    error={errors.identificacion?.message}
                    placeholder="123456789"
                    rules={validations.genericField("Identificación", { isNumeric: true, max: 10, min: 6 })}
                />

                <View style={styles.inputSpacer}></View>

                <Input
                    control={control}
                    name="nombre"
                    borderStyle
                    label={inputsLabel[watch("tipo")].name}
                    error={errors?.nombre?.message}
                    rules={validations.genericField("Nombre")}
                />

                <View style={styles.inputSpacer}></View>

                {watch("tipo") === "Empresa" && (
                    <Input
                        control={control}
                        name="nombreContacto"
                        label="Persona de contacto"
                        borderStyle
                        error={errors.nombreContacto?.message}
                        placeholder="Nombre de contacto"
                        rules={validations.genericField("Nombre de contacto")}
                    />
                )}

                <View style={styles.inputSpacer}></View>

                <Input
                    control={control}
                    name="email"
                    label="Email"
                    borderStyle
                    error={errors.email?.message}
                    placeholder="nombre@dominio.com"
                    rules={validations.email}
                />

                <View style={styles.inputSpacer}></View>

                <Input
                    control={control}
                    name="telefono"
                    numeric
                    label="Teléfono"
                    borderStyle
                    error={errors.telefono?.message}
                    placeholder="1234567890"
                    rules={validations.genericField("teléfono", { isNumeric: true, length: 10 })}
                />

                <View style={styles.inputSpacer}></View>

                <AnimatePresence>
                    {error && (
                        <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <Text style={styles.error}>{error}</Text>
                        </MotiView>
                    )}
                </AnimatePresence>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={() => router.push("/dashboard/proveedores")}>
                        <ThemedText size='semi_small' type='medium'>Regresar</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, styles.buttonCreate]} onPress={handleSubmit(onSubmit)}>
                        <ThemedText size='semi_small' type='medium' style={styles.buttonCreateText}>Crear</ThemedText>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.white_100,
    },
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        padding: 20,
        paddingBottom: 80, // Asegúrate de dejar espacio suficiente para los botones
    },
    inputSpacer: {
        marginBottom: 8
    },
    button: {
        flex: 1,
        borderRadius: 4,
        paddingVertical: 6,
        paddingHorizontal: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: '#ddd',
    },
    buttonCreate: {
        backgroundColor: theme.colors.main
    },
    buttonCreateText: {
        color: theme.colors.white
    },
    title: {
        textAlign: "center",
        marginBottom: 0,
    },
    subtitle: {
        marginBottom: 24,
        textAlign: "center"
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        gap: 8
    },
    error: {
        color: theme.colors.error,
    },
});

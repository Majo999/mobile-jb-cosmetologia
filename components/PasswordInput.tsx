import { theme } from "@/constants/theme";
import { Control, useController } from "react-hook-form";
import { StyleSheet, TextInput, TextInputProps, View, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from "react";
import { validations } from "@/utils/form-validations";
import { ThemedText } from "./ThemedText";
import { AnimatePresence, MotiView } from "moti";

interface Props extends TextInputProps {
    name: string;
    defaultValue?: string;
    control: Control<any, any>;
    error?: string;
}

export function PasswordInput({ name, defaultValue = "", control, error, ...props }: Props) {
    const { field } = useController({
        name,
        defaultValue,
        control,
        rules: validations.password
    });

    const [isPasswordVisible, setPasswordVisibility] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordVisibility(!isPasswordVisible);
    };

    return (
        <View style={styles.main}>
            <View style={styles.header}>
                <ThemedText type="semi_bold">Contraseña</ThemedText>
                <AnimatePresence>

                    {
                        error && <MotiView from={{ opacity: 0 }} exit={{ opacity: 0 }} animate={{ opacity: 1 }} >
                            <ThemedText size="small" style={styles.error}>{error}</ThemedText>
                        </MotiView>
                    }
                </AnimatePresence>

            </View>
            <View style={styles.container}>
                <TextInput
                    style={styles.input}
                    value={field.value}
                    onChangeText={field.onChange}
                    secureTextEntry={!isPasswordVisible}  // Cambia la visibilidad del texto
                    defaultValue={defaultValue}
                    {...props}
                />
                <TouchableOpacity onPress={togglePasswordVisibility}>
                    <Ionicons
                        name={isPasswordVisible ? "eye-off" : "eye"}  // Icono cambia dinámicamente
                        size={24}
                        color={theme.colors.black}
                        style={styles.icon}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    error: {
        color: theme.colors.error
    },
    main: {
        gap: 8
    },
    container: {
        backgroundColor: theme.colors.white_100,
        paddingHorizontal: 8,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center", // Centra verticalmente el ícono con el input
    },
    input: {
        flex: 1, // Ocupa todo el espacio disponible
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    icon: {
        marginRight: 8,
        fontSize: 16
    }
});

export default PasswordInput;

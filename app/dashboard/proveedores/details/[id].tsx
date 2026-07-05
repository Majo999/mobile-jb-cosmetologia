import React from 'react';
import { StyleSheet, View, Text, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useSWR from 'swr';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { theme } from "@/constants/theme";
import { ThemedText } from '@/components/ThemedText';
import { fetcher } from '@/utils/fetcher';

interface ProviderDetails {
    tipo: string;
    identificacion: string;
    nombre: string;
    tipoDocumento?: string;
    nombreContacto?: string;
    email: string;
    telefono: string;
}

interface Response {
    proveedor: ProviderDetails;
}

export default function ProviderDetailsPage() {
    const { id } = useLocalSearchParams();
    const { data, error, isLoading } = useSWR<Response>(`/proveedores/by-id/${id}`, fetcher());
    const router = useRouter();

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.main} />
                <ThemedText>Cargando datos del proveedor...</ThemedText>
            </View>
        );
    }

    if (error || !data) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.error}>Error al cargar los datos del proveedor</Text>
            </View>
        );
    }

    const { tipo, identificacion, nombre, tipoDocumento, nombreContacto, email, telefono } = data.proveedor;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <ThemedText style={styles.title} size="medium" type="bold">
                Detalles del Proveedor
            </ThemedText>

            <View style={styles.detailContainer}>
                <Text style={styles.label}>Tipo de Proveedor:</Text>
                <Text style={styles.value}>{tipo}</Text>
            </View>

            <View style={styles.detailContainer}>
                <Text style={styles.label}>Identificación:</Text>
                <Text style={styles.value}>{identificacion}</Text>
            </View>

            <View style={styles.detailContainer}>
                <Text style={styles.label}>Nombre:</Text>
                <Text style={styles.value}>{nombre}</Text>
            </View>

            {tipo === 'Empresa' && (
                <View style={styles.detailContainer}>
                    <Text style={styles.label}>Nombre de Contacto:</Text>
                    <Text style={styles.value}>{nombreContacto}</Text>
                </View>
            )}

            <View style={styles.detailContainer}>
                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{email}</Text>
            </View>

            <View style={styles.detailContainer}>
                <Text style={styles.label}>Teléfono:</Text>
                <Text style={styles.value}>{telefono}</Text>
            </View>

            {tipo === 'Persona' && (
                <View style={styles.detailContainer}>
                    <Text style={styles.label}>Tipo de Documento:</Text>
                    <Text style={styles.value}>{tipoDocumento}</Text>
                </View>
            )}

            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color={theme.colors.white} />
                <Text style={styles.backButtonText}>Ir hacia atrás</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: theme.colors.white_100,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
        marginBottom: 24,
    },
    detailContainer: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.black_200,
    },
    value: {
        fontSize: 16,
        color: theme.colors.black,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.main,
        paddingVertical: 10,
        borderRadius: 5,
        marginTop: 30,
    },
    backButtonText: {
        color: theme.colors.white,
        marginLeft: 10,
        fontSize: 16,
    },
    error: {
        color: theme.colors.error,
    },
});

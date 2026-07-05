import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useSWR from 'swr';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { theme } from "@/constants/theme";
import { useRequest } from '@/hooks/useRequest';
import { ThemedText } from '@/components/ThemedText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetcher } from '@/utils/fetcher';

interface Response {
    proveedor: {
        nombre: string;
    };
}

export default function Delete() {
    const { id } = useLocalSearchParams(); // Obtener el ID del proveedor desde la URL
    const { request, isLoading: isDeleting, error: errorInRequest } = useRequest(); // Hook personalizado para peticiones
    const { data, error, isLoading } = useSWR(`/proveedores/by-id/${id}`, fetcher<Response>()); // Obtener datos del proveedor
    const router = useRouter();

    const handleDelete = async () => {
        const token = await AsyncStorage.getItem("token"); // Obtener token del almacenamiento
        request({
            url: `/proveedores/${id}`,
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`
            },
            cb: () => {
                router.push("/dashboard/proveedores"); // Redirigir después de eliminar
            },
        });
    };

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.main} />
                <ThemedText>Cargando datos del proveedor...</ThemedText>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.error}>Error al cargar los datos del proveedor</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.confirmationContainer}>
                <Ionicons name="warning" size={64} color={theme.colors.error} />
                <ThemedText style={styles.title} size='medium' type='bold'>
                    ¿Estás seguro de que quieres eliminar al proveedor {data?.proveedor?.nombre}?
                </ThemedText>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={() => router.push("/dashboard/proveedores")}>
                        <ThemedText size='semi_small' type='medium'>Cancelar</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.button, styles.buttonDelete]}
                        onPress={handleDelete}
                        disabled={isDeleting}
                    >
                        <ThemedText size='semi_small' type='medium' style={styles.buttonDeleteText}>
                            {isDeleting ? 'Eliminando...' : 'Eliminar'}
                        </ThemedText>
                    </TouchableOpacity>
                </View>
                {
                    errorInRequest && <ThemedText type='semi_bold' style={styles.error}>{errorInRequest}</ThemedText>
                }
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    error: {
        color: theme.colors.error,
        textAlign: "center",
        marginTop: 24
    },
    container: {
        flex: 1,
        backgroundColor: theme.colors.white_100,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    confirmationContainer: {
        alignItems: 'center',
    },
    title: {
        textAlign: "center",
        marginVertical: 20,
        color: theme.colors.error,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        width: '100%',
        gap: 10,
    },
    button: {
        flex: 1,
        borderRadius: 4,
        paddingVertical: 10,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    buttonDelete: {
        backgroundColor: theme.colors.error,
    },
    buttonDeleteText: {
        color: theme.colors.white,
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
});

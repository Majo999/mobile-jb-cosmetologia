import React, { useState, useEffect } from 'react';
import { View, Text, Alert, StyleSheet, Dimensions, TouchableOpacity, ActivityIndicator, ScrollView, TextInput, TouchableHighlight } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useSWR from 'swr';
import { fetcher } from '@/utils/fetcher';
import FontistoIcons from '@expo/vector-icons/Fontisto';
import FeatherIcon from '@expo/vector-icons/Feather';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import OcticonsIcons from '@expo/vector-icons/Octicons';
import 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { theme } from '@/constants/theme';

interface Compra {
    id: string;
    fecha: string;
    metodo_pago: string;
    costo: number;
    proveedor: {
        nombre: string;
    };
    estaAnulado: boolean;
}

interface Response {
    compras: Compra[];
}

export default function Compras() {
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState(search);

    const { data, isLoading, error } = useSWR(`/compras/all-with-search?search=${debouncedSearch}`, fetcher<Response>());

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    if (isLoading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={theme.colors.black} />
                <Text style={styles.loadingText}>Cargando compras...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={24} color={theme.colors.error} />
                <Text style={styles.errorText}>Error al cargar las compras. Inténtalo nuevamente.</Text>
            </View>
        );
    }

    return (
        <View style={styles.main}>
            <ScrollView contentContainerStyle={styles.scrollViewContent} style={styles.scrollView}>
                <View style={styles.input}>
                    <EvilIcons name="search" size={20} />
                    <TextInput
                        placeholder="Busca compras"
                        value={search}
                        onChangeText={(text) => setSearch(text)}
                        style={styles.textInput}
                    />
                </View>

                <View style={styles.listContainer}>
                    {data?.compras.map((item) => {
                        const precio = new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                            maximumFractionDigits: 0
                        }).format(item.costo)

                        const fecha = new Date(item.fecha + 'T00:00:00-05:00').toLocaleDateString("es", { day: "numeric", month: "long" })

                        return (
                            <View
                                style={styles.compraContainer}
                                key={item.id}
                            >
                                <View style={styles.compraRow}>
                                    <ThemedText type="semi_bold" style={styles.compraDate}>{fecha}</ThemedText>
                                    <ThemedText size="small" type='medium' style={styles.compraCosto}>COP {precio}</ThemedText>
                                </View>

                                <View style={styles.compraRows}>
                                    <View style={styles.small_row}>
                                        <FontistoIcons size={14} name="shopping-store" color={theme.colors.black_600} />
                                        <ThemedText size="semi_small" gray>
                                            {item.proveedor.nombre}
                                        </ThemedText>
                                    </View>
                                    <View style={styles.compraRow}>
                                        <View style={styles.small_row}>
                                            <FeatherIcon size={14} name="credit-card" color={theme.colors.black_600} />
                                            <ThemedText size="semi_small" gray>
                                                {item.metodo_pago}
                                            </ThemedText>
                                        </View>

                                        <ThemedText size="small" type='medium' style={[item.estaAnulado ? styles.anulado : styles.noAnulado]}>{item.estaAnulado ? "Anulada" : "Confirmada"}</ThemedText>
                                    </View>
                                </View>
                            </View>
                        )
                    })}
                </View>
            </ScrollView>            
        </View>
    );
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        padding: 20,
        paddingBottom: 80,
    },
    main: {
        flex: 1,
    },
    action: {
        aspectRatio: 1,
        padding: 6,
        fontSize: 18,
        borderRadius: 100,
    },
    actionDelete: {
        backgroundColor: '#F322',
    },
    actionUpdate: {
        backgroundColor: '#75D2',
    },
    input: {
        borderColor: theme.colors.white_400,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 8,
        flexDirection: 'row',
        gap: 4,
        alignItems: 'center',
    },
    textInput: {
        flex: 1,
        paddingVertical: 0,
        paddingHorizontal: 8,
    },
    small_row: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        flexDirection: 'row',
    },
    compraDate: {
        fontSize: 18,
    },
    compraCosto: {
        paddingHorizontal: 12,
        borderRadius: 25,
        fontSize: 11,
        lineHeight: 24,
        backgroundColor: '#08c2',
        color: '#0081cf',
    },
    anulado: {
        paddingHorizontal: 12,
        borderRadius: 25,
        fontSize: 11,
        lineHeight: 24,
        backgroundColor: '#F322',
        color: theme.colors.error,
    },
    noAnulado: {
        fontSize: 11,
        paddingHorizontal: 12,
        borderRadius: 25,
        lineHeight: 24,
        backgroundColor: "#0A03",
        color: theme.colors.success
    },
    compraRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    compraRows: {
        gap: 8,
    },
    container: {
        paddingTop: 16,
        paddingHorizontal: 20,
        flex: 1,
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: theme.colors.black,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    errorText: {
        marginTop: 10,
        fontSize: 16,
        color: theme.colors.error,
        textAlign: 'center',
    },
    compraContainer: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderColor: theme.colors.white_400,
        borderRadius: 8,
        borderWidth: 1,
        gap: 12,
    },
    compraNombre: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.black,
    },
    compraInfo: {
        fontSize: 14,
        color: theme.colors.black,
    },
    listContainer: {
        marginVertical: 16,
        gap: 12,
    },
    add: {
        backgroundColor: theme.colors.main,
        aspectRatio: 1,
        padding: 8,
        position: 'absolute',
        right: 20,
        bottom: 24,
        borderRadius: 100,
        shadowColor: '#ff0',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
});

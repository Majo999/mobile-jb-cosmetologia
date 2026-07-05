import React, { useState, useEffect } from 'react';
import { View, Text, Alert, StyleSheet, Dimensions, TouchableOpacity, ActivityIndicator, ScrollView, TextInput, TouchableHighlight, Touchable } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import useSWR from 'swr';
import { fetcher } from '@/utils/fetcher';
import FontistoIcons from '@expo/vector-icons/Fontisto';
import FeatherIcon from '@expo/vector-icons/Feather';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import FeatherIcons from '@expo/vector-icons/Feather';
import OcticonsIcons from '@expo/vector-icons/Octicons';
import 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { theme } from '@/constants/theme';

interface Proveedor {
    id: string;
    identificacion: string;
    nombre: string;
    nombreContacto: string;
    email: string;
    telefono: string;
    tipo: string;
    tipoDocumento: string;
}

interface Response {
    proveedores: Proveedor[]
}

export default function Proveedores() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState(search);

    const { data, isLoading, error } = useSWR(`/proveedores/all-with-search?search=${debouncedSearch}`, fetcher<Response>());


    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300); // 300ms delay for debouncing

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    if (isLoading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={theme.colors.black} />
                <Text style={styles.loadingText}>Cargando proveedores...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={24} color={theme.colors.error} />
                <Text style={styles.errorText}>Error al cargar los proveedores. Inténtalo nuevamente.</Text>
            </View>
        );
    }

    return (
        <View style={styles.main}>
            <ScrollView
                contentContainerStyle={styles.scrollViewContent}
                style={styles.scrollView}
            >
                <View style={styles.input}>
                    <EvilIcons name='search' size={20} />
                    <TextInput
                        placeholder='Busca proveedores'
                        value={search}
                        onChangeText={(text) => setSearch(text)}
                        style={styles.textInput}
                    />
                </View>

                <View style={styles.listContainer}>
                    {data?.proveedores.map((item) => (
                        <TouchableOpacity style={styles.proveedorContainer} key={item.id} onPress={() => router.push(`/dashboard/proveedores/details/${item.id}`)}>
                            <View style={styles.proveedorRow}>
                                <ThemedText type='semi_bold' style={styles.providerName}>{item.nombre}</ThemedText>
                                <ThemedText size='small' style={styles.providerType}>{item.tipo}</ThemedText>
                            </View>

                            <View style={styles.proveedorRows}>
                                <View style={styles.small_row}>
                                    <FontistoIcons size={14} name='email' color={theme.colors.black_600} />
                                    <ThemedText size='semi_small' gray >
                                        {item.email}
                                    </ThemedText>
                                </View>
                                <View style={styles.proveedorRow}>
                                    <View style={styles.small_row}>
                                        <FeatherIcon size={14} name='phone' color={theme.colors.black_600} />
                                        <ThemedText size='semi_small' gray >
                                            {item.telefono}
                                        </ThemedText>
                                    </View>

                                    <View style={styles.small_row}>
                                        {/* <TouchableHighlight style={[styles.action, styles.actionUpdate]}>
                                            <OcticonsIcons name='eye' color={theme.colors.main} />
                                        </TouchableHighlight> */}

                                        <TouchableHighlight onPress={() => router.push(`/dashboard/proveedores/update/${item.id}`)} style={[styles.action, styles.actionUpdate]}>
                                            <OcticonsIcons name='pencil' color={theme.colors.main} />
                                        </TouchableHighlight>

                                        <TouchableHighlight onPress={() => router.push(`/dashboard/proveedores/delete/${item.id}`)} style={[styles.action, styles.actionDelete]}>
                                            <FeatherIcons name='trash' color={theme.colors.error} />
                                        </TouchableHighlight>
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <Link href={"/dashboard/proveedores/new"} style={styles.add}>
                <AntDesign name='plus' color={theme.colors.white} size={20} />
            </Link>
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
        flex: 1
    },
    action: {
        aspectRatio: 1,
        padding: 6,
        fontSize: 18,
        borderRadius: 100
    },
    actionDelete: {
        backgroundColor: "#F322"
    },
    actionUpdate: {
        backgroundColor: "#75D2"
    },
    input: {
        borderColor: theme.colors.white_400,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 8,
        flexDirection: "row",
        gap: 4,
        alignItems: "center"
    },
    textInput: {
        flex: 1,
        paddingVertical: 0,
        paddingHorizontal: 8,
    },
    small_row: {
        display: "flex",
        alignItems: "center",
        gap: 4,
        flexDirection: "row"
    },
    providerName: {
        fontSize: 18
    },
    providerType: {
        paddingHorizontal: 8,
        borderRadius: 25,
        lineHeight: 24,
        backgroundColor: "#08c2",
        color: "#0081cf"
    },
    proveedorRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        flexWrap: "wrap"
    },
    proveedorRows: {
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
    proveedorContainer: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderColor: theme.colors.white_400,
        borderRadius: 8,
        borderWidth: 1,
        gap: 12
    },
    proveedorNombre: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.black,
    },
    proveedorInfo: {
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
        position: "absolute",
        right: 20,
        bottom: 24,
        borderRadius: 100,
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    }
});

import React, { useState, useEffect } from 'react';
import { View, Text, Alert, StyleSheet, Dimensions, TouchableOpacity, ActivityIndicator, ScrollView, TextInput } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import useSWR from 'swr';
import { fetcher } from '@/utils/fetcher';
import FontistoIcons from '@expo/vector-icons/Fontisto';
import FeatherIcon from '@expo/vector-icons/Feather';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { ThemedText } from '@/components/ThemedText';
import { theme } from '@/constants/theme';
import { Avatar } from '@/components/Avatar';

interface Cosmetologo {
    id: string;
    nombre: string;
    avatar: string;
}

interface Cliente {
    id: string;
    nombre: string;
    avatar: string;
}

interface Servicio {
    id: string;
    nombre: string;
}

interface Cita {
    id: string;
    cosmetologo: Cosmetologo;
    cliente: Cliente;
    servicio: Servicio;
    estado: 'Expirada' | 'Pendiente' | 'Cancelada' | 'Completa';
    fecha: string;
    fechaFormateada: string;
    hora: string;
    horaFin: string;
}

interface Response {
    citas: Cita[];
    total: number;
}

const estados: Record<string, string> = {
    Expirada: 'hsl(0, 70%, 30%)',
    Pendiente: 'hsl(61, 100%, 41%)',
    Cancelada: '#EA1601',
    Completa: '#039b17',
};

export default function Dates() {
    const [search, setSearch] = useState<string>('');
    const [debouncedSearch, setDebouncedSearch] = useState<string>(search);
    const router = useRouter();

    const { data, isLoading, error, mutate } = useSWR(`/citas/all?search=${debouncedSearch}`, fetcher<Response>());
    console.log(JSON.stringify(data, null, 3));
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
                <Text style={styles.loadingText}>Cargando citas...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={24} color={theme.colors.error} />
                <Text style={styles.errorText}>Error al cargar las citas. Inténtalo nuevamente.</Text>
            </View>
        );
    }

    return (
        <View style={styles.main}>
            <ScrollView contentContainerStyle={styles.scrollViewContent} style={styles.scrollView}>
                <View style={styles.input}>
                    <EvilIcons name="search" size={20} />
                    <TextInput
                        placeholder="Buscar citas"
                        value={search}
                        onChangeText={(text) => setSearch(text)}
                        style={styles.textInput}
                    />
                </View>

                <View style={styles.listContainer}>
                    {data?.citas.map(({ id, cosmetologo, servicio, cliente, estado, hora, fecha, fechaFormateada, horaFin }) => {


                        return (
                            <View
                                style={styles.citaContainer}
                                key={id}
                            >
                                <ThemedText type="semi_bold">{servicio.nombre}</ThemedText>
                                <View style={styles.space}></View>

                                <View style={styles.small_row}>
                                    <ThemedText size="small" type='medium' style={[styles.estado, { backgroundColor: estados[estado] }]}>
                                        {estado}
                                    </ThemedText>
                                    <ThemedText size="small" type="medium">
                                        {formatDate(fecha)}
                                    </ThemedText>
                                    <ThemedText>-</ThemedText>
                                    <ThemedText size="small" type="medium">
                                        {formatTimeToAMPM(hora)}
                                    </ThemedText>
                                </View>

                                <View style={styles.space}></View>
                                <View style={styles.small_row}>
                                    <Avatar name={cosmetologo.nombre} avatar={cosmetologo.avatar} />
                                    <ThemedText type="semi_bold" size='semi_small'> {cosmetologo.nombre} </ThemedText>
                                </View>

                                <View style={styles.space}></View>

                                <View style={styles.small_row}>
                                    <Avatar name={cliente.nombre} avatar={cliente.avatar} />
                                    <ThemedText type="semi_bold" size='semi_small'> {cliente.nombre} </ThemedText>
                                </View>
                                <View style={styles.space}></View>


                            </View>
                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    estado: {
        color: theme.colors.white,
        paddingHorizontal: 8,
        borderRadius: 24
    },
    space: {
        marginTop: 8,
    },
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
    listContainer: {
        flexDirection: 'column',
        gap: 12,
    },
    citaContainer: {
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: theme.colors.white_400,
    },
    citaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    small_row: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        flexDirection: 'row',
    },
    citaNombre: {
        fontSize: 18,
    },
    add: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: theme.colors.main,
        padding: 14,
        borderRadius: 30,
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
    },
    errorText: {
        marginTop: 10,
        fontSize: 16,
        color: theme.colors.error,
    },
});

function formatTimeToAMPM(time: string) {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, '0');

    return `${formattedHours}:${formattedMinutes} ${period}`;
}

function formatDate(inputDate: string) {
    const date = new Date(inputDate + 'T00:00:00-05:00');

    const formatter = new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return formatter.format(date);
}
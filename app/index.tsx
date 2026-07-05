import { Button, Input } from '@/components';
import { ThemedText } from '@/components/ThemedText';
import { theme } from '@/constants/theme';
import React, { useEffect } from 'react';
import { View, Text, Alert, StyleSheet, Dimensions, TouchableHighlight, TouchableOpacity, Image } from 'react-native';
import { useForm } from 'react-hook-form';
import { validations } from '@/utils/form-validations';
import PasswordInput from '@/components/PasswordInput';
import { LinearGradient, } from 'expo-linear-gradient';
import { useRequest } from '@/hooks/useRequest';
import { AnimatePresence, MotiText } from 'moti';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';


interface Inputs {
    email: string;
    password: string;
}

interface Response {
    token: string;
}

export default function Login() {
    const { control, handleSubmit, formState: { errors } } = useForm<Inputs>({
        defaultValues: {
            email: "jb.cosmetologia2000@gmail.com",
            password: "jb-cosmetologia2026"
        }
    });

    
    const { error, isLoading, request } = useRequest()

    const onSubmit = (data: Inputs) => {
        request<Response>({
            url: "/auth/login-mobile",
            method: "POST",
            data,
            cb: async (data: Response) => {
                await AsyncStorage.setItem("token", data.token)
                const token = await AsyncStorage.getItem("token")
                router.replace("/dashboard/proveedores")

            }
        })
    };



    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#7F56D9', '#4B0082']}
                style={styles.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                locations={[0, 1]}
            >
                <Image src='https://i.postimg.cc/VNLMCbGd/Logo-1.png' style={styles.headerImage} />
            </LinearGradient>

            <View style={styles.form}>

                <View>
                    <ThemedText type='semi_bold' size='medium'>Bienvenido de vuelta!</ThemedText>
                    <ThemedText style={styles.form__description}>
                        Para mantenerte conectado, inicia sesión con tu información personal
                    </ThemedText>

                    <View style={styles.inputs_container}>
                        <Input error={errors?.email?.message} label='Email' control={control} rules={validations.email} name='email' placeholder='Email' />
                        <PasswordInput error={errors?.password?.message} name="password" control={control} placeholder='Contraseña' />

                        <Button isLoading={isLoading} title='Inicia sesión' onPress={handleSubmit(onSubmit)}></Button>
                    </View>

                    <AnimatePresence>
                        {
                            error && <MotiText style={styles.error} from={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <ThemedText type='semi_bold' size='semi_small'>{error}</ThemedText>
                            </MotiText>
                        }
                    </AnimatePresence>

                </View>


                <View style={styles.footer}>
                    <View style={styles.divider}></View>
                    <ThemedText size='small' type='medium' style={styles.footer_text} center>Recuerda, en esta aplicación puedes gestionar los proveedores. En caso de no tener acceso a este módulo, comunícate con tu administrador</ThemedText>
                </View>


            </View>
        </View>
    );
}

const { height, width } = Dimensions.get("screen");

const styles = StyleSheet.create({
    error: {
        color: theme.colors.error,
        textAlign: "center",
        marginTop: 16
    },
    headerImage: {
        height: 28,
        width: 212
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.white_300,
        width: width - 24 * 2
    },
    footer_text: {
        color: theme.colors.black_700
    },
    footer: {
        gap: 8,
        alignItems: "center",
        justifyContent: "center"
    },
    inputs_container: {
        gap: 16,
        marginTop: 12
    },
    container: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    header: {
        height: height * 0.225,
        paddingLeft: 24,
        justifyContent: "center",
        backgroundColor: theme.colors.main
    },
    headerTitle: {
        color: theme.colors.white,
        fontSize: 28
    },
    form: {
        padding: 24,
        paddingTop: 40,
        marginTop: -30,
        borderRadius: 20,
        backgroundColor: theme.colors.white,
        height: height * 0.725,
        justifyContent: "space-between"
    },
    form__title: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 8,
        color: "#000",
    },
    form__description: {
        color: "#888",
        fontSize: 14,
        lineHeight: 16,
        marginBottom: 24,
        marginTop: 4
    },
    loginButton: {
        backgroundColor: theme.colors.main,
        paddingVertical: 12,
        borderRadius: 8,

        alignItems: 'center',
        marginTop: 8,
    },
    loginButtonText: {
        color: theme.colors.white
    },
    socialLoginContainer: {
        marginTop: 8,
    },
    socialButton: {
        backgroundColor: theme.colors.white,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 12,
    },
    socialButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    socialButtonText: {
        marginLeft: 10,
        color: '#555',
    },
});


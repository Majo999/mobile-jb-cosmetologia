import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { motion } from 'framer-motion';
import { MotiView } from 'moti';
import { ThemedText } from './ThemedText';
import { theme } from '@/constants/theme';

interface RadioOption {
    value: string;
    label: string;
    Icon?: React.ComponentType<any>;
}

interface InputRadioAtomProps {
    control: Control<any>;
    name: string;
    tabs: RadioOption[];
    label?: string;
    defaultValue?: string;
}


export const InputRadio = ({ control, name, tabs, label, defaultValue }: InputRadioAtomProps) => {
    return (
        <View style={styles.container}>
            <ThemedText type="semi_bold">{label ?? ""}</ThemedText>

            <View style={styles.buttonContainer}>
                {tabs.map(({ value, label, Icon }) => (
                    <Controller
                        key={value}
                        name={name}
                        defaultValue={defaultValue}
                        control={control}
                        render={({ field: { onChange, value: selectedValue } }) => (
                            <TouchableOpacity
                                onPress={() => onChange(value)}
                                style={[
                                    styles.button,
                                    selectedValue === value && styles.buttonActive,
                                ]}
                            >

                                <ThemedText size='semi_small' style={[
                                    styles.buttonText,
                                    selectedValue === value && styles.buttonTextActive,
                                ]}>{label}</ThemedText>
                            </TouchableOpacity>
                        )}
                    />
                ))}
            </View>
        </View>
    );
};


const styles = StyleSheet.create({
    buttonText: {
        textAlign: "center"
    },
    buttonTextActive: {
        color: theme.colors.white,
    },
    container: {
        marginBottom: 16,
        gap: 8
    },
    label: {
        marginBottom: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: "row",
        gap: 8
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        flex: 1,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    buttonActive: {
        backgroundColor: '#7F56D9', // active background color
    },
    bubble: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
    },
});
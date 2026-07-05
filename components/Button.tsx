import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { ThemedText } from './ThemedText';

type ButtonType = 'primary' | 'secondary';

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    type?: ButtonType;
    style?: ViewStyle;
    textStyle?: TextStyle;
    isLoading?: boolean
}

export const Button = ({ title, onPress, type = 'primary', style, textStyle, isLoading }: CustomButtonProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                type === 'primary' ? styles.primaryButton : styles.secondaryButton,
                style,
            ]}
            onPress={onPress}
        >
            <ThemedText
                type='semi_bold'

                style={[
                    styles.buttonText,
                    type === 'primary' ? styles.primaryButtonText : styles.secondaryButtonText,
                    textStyle,
                ]}
            >
                
                {
                    isLoading && "Cargando..."
                }
                {
                    !isLoading && title
                }
            </ThemedText>
            
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: '#7F56D9', // Color morado
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderColor: '#000', // Borde negro
        borderWidth: 1,
    },
    buttonText: {
        fontSize: 16,
    },
    primaryButtonText: {
        color: '#fff', // Letras blancas
    },
    secondaryButtonText: {
        color: '#000', // Letras negras
    },
});


import { theme } from "@/constants/theme";
import { Control, useController } from "react-hook-form";
import { StyleSheet, Text, TextInput, TextInputProps, View, KeyboardTypeOptions } from "react-native";
import { AnimatePresence, MotiView } from "moti";
import { ThemedText } from "./ThemedText";

interface Props extends TextInputProps {
    name: string;
    defaultValue?: string;
    icon?: string;
    control: Control<any, any>;
    rules: any;
    label?: string;
    error?: string;
    borderStyle?: boolean;
    numeric?: boolean; // Nuevo prop para controlar el tipo de entrada
}

export function Input({ name, defaultValue = "", icon = "eye", control, rules, label, error, borderStyle, numeric = false, ...props }: Props) {
    const { field } = useController({
        name,
        defaultValue,
        control,
        rules
    });

    // Define el tipo de teclado basado en el prop numeric
    const keyboardType: KeyboardTypeOptions = numeric ? 'numeric' : 'default';

    return (
        <View style={styles.main}>
            <View style={styles.header}>
                <ThemedText type="semi_bold">{label ?? ""}</ThemedText>
                <AnimatePresence>
                    {error && (
                        <MotiView from={{ opacity: 0 }} exit={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <ThemedText size="small" style={styles.error}>{error}</ThemedText>
                        </MotiView>
                    )}
                </AnimatePresence>
            </View>

            <View style={[styles.container, borderStyle && styles.containerBordered]}>
                <TextInput
                    style={styles.input}
                    value={field.value}
                    onChangeText={field.onChange}
                    defaultValue={defaultValue}
                    keyboardType={keyboardType} // Aplica el tipo de teclado
                    {...props}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    error: {
        color: theme.colors.error
    },
    main: {
        gap: 8
    },
    containerBordered: {
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    container: {
        backgroundColor: theme.colors.white_100,
        paddingVertical: 8,
        paddingLeft: 8,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    input: {
        flex: 1,
        borderRadius: 8,
        paddingLeft: 12
    },
    icon: {
        fontSize: 16
    },
    label: {}
});

export default Input;

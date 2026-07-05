import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Image, StyleSheet } from 'react-native';
import { Controller, Control, FieldError, RegisterOptions } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { MotiView } from 'moti';
import { ThemedText } from './ThemedText';

// Define types for the component props
interface Option {
    label: string;
    value: string;
    Icon?: React.ComponentType<any>;
    image?: string;
}

interface SelectAtomProps {
    options: Option[];
    name: string;
    control: Control<any>;
    error?: FieldError | undefined;
    label: string;
    rules?: RegisterOptions;
    defaultValue?: Option | null;
    isRequired?: boolean;
    afterOnChange?: (selected: Option) => void;
}

// Example styles; adjust as needed
const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        gap: 8
    },
    label: {
        marginBottom: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
    required: {
        color: 'red',
    },
    button: {
        padding: 10,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#ddd',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    arrow: {
        marginLeft: 8,
    },
    optionList: {
        backgroundColor: '#fff',
        borderRadius: 4,
        marginTop: 8,
        maxHeight: 200,
    },
    option: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    optionActive: {
        backgroundColor: '#7F56D9', // active background color
    },
});

export const SelectAtom: React.FC<SelectAtomProps> = ({ options, name, control, error, label, rules, defaultValue, isRequired = true, afterOnChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('');

    const filteredOptions = options.filter(({ label }) => label.toLowerCase().includes(filter.toLowerCase()));

    return (
        <View style={styles.container}>
            <ThemedText type="semi_bold">{label ?? ""}</ThemedText>

            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue ?? null}
                rules={rules ?? {}}
                render={({ field: { onChange, value } }) => (
                    <>
                        <TouchableOpacity
                            style={styles.button}
                            onPress={() => setIsOpen(!isOpen)}
                        >
                            <Text>
                                {value?.label ?? label}
                            </Text>
                            {/* <Arrow style={styles.arrow} /> */}
                        </TouchableOpacity>

                        <AnimatePresence>
                            {isOpen && (
                                <MotiView
                                    from={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    style={styles.optionList}
                                >

                                    <FlatList
                                        data={filteredOptions}
                                        keyExtractor={item => item.value}
                                        renderItem={({ item: { label, value: val, Icon, image } }) => (
                                            <TouchableOpacity
                                                style={[
                                                    styles.option,
                                                    value?.value === val && styles.optionActive,
                                                ]}
                                                onPress={() => {
                                                    setIsOpen(false);
                                                    onChange({ label, value: val, Icon, image });
                                                    afterOnChange && afterOnChange({ label, value: val, Icon, image });
                                                }}
                                            >
                                                {Icon && <Icon />}
                                                {image && <Image source={{ uri: image }} style={{ width: 20, height: 20 }} />}
                                                <Text>{label}</Text>
                                            </TouchableOpacity>
                                        )}
                                    />
                                </MotiView>
                            )}
                        </AnimatePresence>
                    </>
                )}
            />

            {error && <Text style={{ color: 'red' }}>{error.message}</Text>}
        </View>
    );
};

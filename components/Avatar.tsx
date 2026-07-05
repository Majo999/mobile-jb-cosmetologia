import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

interface AvatarAtomProps {
    name: string;
    avatar?: string;
    size?: number;
}

export function Avatar({ name, avatar, size = 32 }: AvatarAtomProps) {
    const firstLetter = name?.[0]?.toUpperCase();

    return (
        <View style={[styles.avatar, { width: size, height: size }]}>
            {avatar ? (
                <Image source={{ uri: avatar }} style={[styles.avatarImage, { width: size, height: size }]} />
            ) : (
                <Text style={styles.avatar_text}>{firstLetter ?? '?'}</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    avatar: {
        aspectRatio: 1,
        backgroundColor: theme.colors.main_100,
        padding: 8,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarImage: {
        borderRadius: 100,
        resizeMode: 'cover',
    },
    avatar_text: {
        color: theme.colors.main,
        lineHeight: 16,
        fontSize: 14,
    },
});

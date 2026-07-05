import { theme } from '@/constants/theme';
import { StyleSheet, Text, TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
    lightColor?: string;
    darkColor?: string;
    type?: 'normal' | 'bold' | 'medium' | 'semi_bold';
    size?: 'big' | 'regular' | 'medium' | "semi_small" | "small";
    center?: boolean;
    gray?: boolean;
};

export function ThemedText({ style, type = 'normal', size = 'regular', children, center = false, gray, ...props }: ThemedTextProps) {
    const styles = [
        {
            fontFamily: type,
        },
        center && sizes.center,
        sizes[size],
        gray && sizes.gray,
        style,
    ];

    return (
        <Text style={styles} {...props}>
            {children}
        </Text>
    );
}

const sizes = StyleSheet.create({
    big: {
        fontSize: 32,
    },
    medium: {
        fontSize: 24,
    },
    regular: {
        fontSize: 16,
    },
    semi_small: {
        fontSize: 14,
    },
    small: {
        fontSize: 12,
    },
    center: {
        textAlign: "center"
    },
    gray: {
        color: theme.colors.black_600
    }
});

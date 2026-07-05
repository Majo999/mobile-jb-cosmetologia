import { ThemedText } from '@/components/ThemedText';
import { fetcher } from '@/utils/fetcher';
import { Slot, router, usePathname, Link, Href } from 'expo-router';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import useSWR from 'swr';
import { MotiView } from 'moti';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { theme } from '@/constants/theme';
import { Avatar } from '@/components/Avatar';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function DashboardLayout() {

    const path = usePathname()

    const handleLogout = () => {
        router.push('/');
    };




    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerColumn}>

                    <Avatar  name="Administrador"></Avatar>

                    <ThemedText style={styles.header_text} size='small' type='semi_bold'>Hola, Administrador</ThemedText>
                </View>


                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <MaterialIcons name='logout' color={theme.colors.white} size={18} />
                </TouchableOpacity>
            </View>

            <MotiView key={path} from={{ opacity: 0 }} animate={{ opacity: 1 }} style={styles.main}>
                <Slot />
            </MotiView>

            <SafeAreaView edges={["bottom"]} style={styles.tabSafeArea}>
                <View style={styles.tabContainer}>
                    {tabs.map((tab) => (
                        <Link href={tab.name} asChild key={`${tab.name}`} style={styles.tab_item}>
                            <TouchableOpacity style={styles.tab}>
                                <Feather
                                    name={tab.icon as any}
                                    size={20}
                                    style={[styles.tab_icon, path === `${tab.name}` && styles.tab_icon_active]}
                                />
                                {
                                    path !== tab.name && (
                                        <ThemedText size='small' type='semi_bold' style={styles.label}>
                                            {tab.label}
                                        </ThemedText>
                                    )
                                }
                            </TouchableOpacity>
                        </Link>
                    ))}
                </View>
            </SafeAreaView>


        </View>
    );
}


const styles = StyleSheet.create({
    tab_item: {
        flex: 1
    },
    tab_icon: {
        color: theme.colors.black_400,
    },
    tab_icon_active: {
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        color: theme.colors.white,
        padding: 10,
        borderRadius: 100,
        aspectRatio: 1,
        backgroundColor: theme.colors.main,
    },
    main: {
        flex: 1
    },
    header_text: {
        color: theme.colors.white,
    },
    avatar_text: {
        color: theme.colors.main,
        lineHeight: 12,
        fontSize: 12
    },
    avatar: {
        aspectRatio: 1,
        backgroundColor: theme.colors.main_100,
        padding: 8,
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center"
    },
    headerColumn: {
        flexDirection: "row",
        gap: 8,
        alignItems: "center"
    },
    container: {
        flex: 1,
    },
    header: {
        // height: height * 0.125,
        paddingTop: 40,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        backgroundColor: theme.colors.main
    },
    icon: {
        height: 16,
        width: 28
    },
    logoutButton: {
        paddingVertical: 6,
        paddingHorizontal: 6,
        backgroundColor: theme.colors.main_500,
        borderRadius: 5,
        aspectRatio: 1,
        flexDirection: "row",
        gap: 8,
        alignItems: "center",
    },
    logoutText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    tabContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 14,
        paddingTop: 20,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: theme.colors.white_300,
    },
    tab: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2
    },
    label: {
        color: theme.colors.black_400,
    },
    activeLabel: {
        color: theme.colors.main,
        fontWeight: 'bold',
    },

    tabSafeArea: {
      backgroundColor: theme.colors.white_300,
    },
});


interface Tab {
    name: Href;
    label: string;
    icon: string
}

const tabs: Tab[] = [
    { name: "/dashboard/proveedores", icon: 'user', label: 'Proveedores' },
    { name: "/dashboard/compras", icon: 'shopping-cart', label: 'Compras' },
    { name: "/dashboard/citas", icon: 'calendar', label: 'Citas' },
];

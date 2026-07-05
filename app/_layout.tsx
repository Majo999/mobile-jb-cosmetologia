import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded] = useFonts({
    normal: require('../assets/fonts/InterRegular.ttf'),
    medium: require('../assets/fonts/InterMedium.ttf'),
    bold: require('../assets/fonts/InterBold.ttf'),
    semi_bold: require("../assets/fonts/InterSemiBold.ttf")
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
      </Stack>
    </SafeAreaProvider>
  );
}

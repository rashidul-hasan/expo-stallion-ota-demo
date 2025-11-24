import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useDeepLinkHandler } from '@/hooks/useDeepLinkHandler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Slot } from 'expo-router';
import { withStallion } from 'react-native-stallion';
import { StallionUpdateModal } from '@/components/StallionUpdateModal';
export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayout() {
  const colorScheme = useColorScheme();
  useDeepLinkHandler();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <GestureHandlerRootView>
      {/* <Stack>
        <Stack.Screen name="/" options={{ headerShown: false }} />
      </Stack> */}
      <Slot />
      <StatusBar style="auto" />
      </GestureHandlerRootView>
      {/* This component will show a update popup if new release is available */}
      <StallionUpdateModal /> 

    </ThemeProvider>
  );
}

export default withStallion(RootLayout)

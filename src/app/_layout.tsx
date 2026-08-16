import '../../global.css';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
import { queryClient } from '@/lib/queryClient';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useAppStore } from '@/store/useAppStore';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);
  const { setColorScheme } = useNativeWindColorScheme();

  useEffect(() => {
    const activeScheme = theme === 'system' ? colorScheme : theme;
    setColorScheme(activeScheme === 'dark' ? 'dark' : 'light');
  }, [theme, colorScheme, setColorScheme]);

  const isDark = theme === 'system' ? colorScheme === 'dark' : theme === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
        <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="match/[id]" options={{ presentation: 'modal' }} />
          <Stack.Screen name="category/[slug]" />
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

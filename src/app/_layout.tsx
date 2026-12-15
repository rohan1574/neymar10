import '../../global.css';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Appearance, Platform, useColorScheme } from 'react-native';
import { queryClient } from '@/lib/queryClient';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useAppStore } from '@/store/useAppStore';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);

  // Applies the in-app theme to the whole app (dark: classes, native views). "system" removes
  // the override so the phone's own setting is followed again (before, once light or dark had
  // been applied, "system" stayed stuck on it). Appearance.setColorScheme does not exist on web,
  // where calling it crashed every page.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    Appearance.setColorScheme(theme === 'system' ? 'unspecified' : theme);
  }, [theme]);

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

import React from 'react';
import { View, Pressable, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAppStore } from '@/store/useAppStore';
import { ThemedText } from '../themed-text';

interface EmptyProps {
  message?: string;
  icon?: string;
  onRetry?: () => void;
}

export function Empty({
  message = 'No matches found',
  icon = 'football-outline',
  onRetry,
}: EmptyProps) {
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';
  const textSecondaryColor = isDark ? '#B0B4BA' : '#60646C';

  return (
    <View className="flex-1 items-center justify-center p-8 mt-12">
      <Ionicons name={icon as any} size={48} color={textSecondaryColor} className="mb-4 opacity-60" />
      <ThemedText className="text-sm text-center mb-5" themeColor="textSecondary">
        {message}
      </ThemedText>
      
      {onRetry && (
        <Pressable
          onPress={onRetry}
          className="px-5 py-2.5 rounded-full bg-[#F0F0F3] dark:bg-[#2E3135]">
          <ThemedText className="text-xs font-bold">Retry</ThemedText>
        </Pressable>
      )}
    </View>
  );
}

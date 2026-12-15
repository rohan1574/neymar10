import React from 'react';
import { View, FlatList, Pressable, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useCategoriesWithCounts } from '@/features/matches/hooks';
import { useAppStore } from '@/store/useAppStore';
import { Header } from '@/components/common/Header';
import { ThemedText } from '@/components/themed-text';

export default function CategoriesScreen() {
  const router = useRouter();
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';

  const categories = useCategoriesWithCounts();

  const handleCategoryPress = (slug: string) => {
    router.push({
      pathname: '/category/[slug]',
      params: { slug },
    });
  };

  return (
    <View className="flex-1 bg-[#ffffff] dark:bg-[#000000]">
      <Header title="CATEGORIES" />

      <FlatList
        data={categories.filter(c => c.slug !== 'all')} // Exclude 'All' for grid category list
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerClassName="p-4 gap-4"
        columnWrapperClassName="justify-between gap-4"
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleCategoryPress(item.slug)}
            className="flex-1 rounded-xl border p-5 items-center justify-center gap-2.5 shadow-sm bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]"
            style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
            <View className="w-[60px] h-[60px] rounded-full justify-center items-center bg-[#E0E1E6] dark:bg-[#262930]">
              <Ionicons name={item.iconName as any} size={28} color={isDark ? '#3C9FFE' : '#0274DF'} />
            </View>
            <ThemedText className="text-base font-bold text-center" type="subtitle">
              {item.name}
            </ThemedText>
            <View className={`px-2.5 py-1 rounded-[12px] ${isDark ? 'bg-[#1E3E66]' : 'bg-[#E6F0FA]'}`}>
              <ThemedText className={`text-[10px] font-bold ${isDark ? 'text-[#BADEFF]' : 'text-[#0274DF]'}`}>
                {item.count} Active
              </ThemedText>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

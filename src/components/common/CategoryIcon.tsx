import React from 'react';
import { ScrollView, Pressable, View, useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SportCategory, SportType } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { ThemedText } from '../themed-text';

interface CategoryIconProps {
  categories: SportCategory[];
  selectedCategory: SportType;
  onSelectCategory: (category: SportType) => void;
}

export function CategoryIcon({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryIconProps) {
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="px-4 py-2.5 gap-4 flex-row">
      {categories.map((category) => {
        const isSelected = selectedCategory === category.slug;
        
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelectCategory(category.slug)}
            className="items-center gap-1.5">
            <View
              className={
                isSelected
                  ? 'w-12 h-12 rounded-full justify-center items-center border relative bg-[#3C9FFE] border-[#3C9FFE]'
                  : 'w-12 h-12 rounded-full justify-center items-center border relative bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]'
              }>
              <Ionicons
                name={category.iconName as any}
                size={22}
                color={isSelected ? '#FFFFFF' : (isDark ? '#ffffff' : '#000000')}
              />
              
              {/* Badge count */}
              {category.count > 0 && (
                <View className="absolute -top-1 -right-1 bg-[#FF2D55] rounded-[9px] min-w-[18px] h-[18px] justify-center items-center px-1">
                  <ThemedText className="text-white text-[9px] font-bold">{category.count}</ThemedText>
                </View>
              )}
            </View>
            <ThemedText
              className={
                isSelected
                  ? 'text-[11px] font-bold text-[#3C9FFE]'
                  : 'text-[11px] font-semibold text-[#60646C] dark:text-[#B0B4BA]'
              }>
              {category.name}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

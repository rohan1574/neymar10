import React from 'react';
import { ScrollView, Pressable } from 'react-native';
import { ThemedText } from '../themed-text';

export type FilterStatus = 'ALL' | 'LIVE' | 'UPCOMING' | 'RECENT';

interface ChipsProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  counts: {
    ALL: number;
    LIVE: number;
    UPCOMING: number;
    RECENT: number;
  };
}

export function Chips({ activeFilter, onFilterChange, counts }: ChipsProps) {
  const filterOptions: { label: string; value: FilterStatus }[] = [
    { label: 'Recent', value: 'RECENT' },
    { label: 'Live', value: 'LIVE' },
    { label: 'Upcoming', value: 'UPCOMING' },
    { label: 'All', value: 'ALL' },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="px-4 py-2 gap-2 flex-row">
      {filterOptions.map((opt) => {
        const isActive = activeFilter === opt.value;
        const count = counts[opt.value];

        return (
          <Pressable
            key={opt.value}
            onPress={() => onFilterChange(opt.value)}
            className={
              isActive
                ? 'px-4 py-2 rounded-[20px] border bg-[#3C9FFE] border-[#3C9FFE]'
                : 'px-4 py-2 rounded-[20px] border bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]'
            }>
            <ThemedText
              className={
                isActive
                  ? 'text-xs font-bold text-white'
                  : 'text-xs font-semibold text-black dark:text-white'
              }>
              {opt.label} ({count})
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

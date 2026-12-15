import React, { useMemo } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useMatchesQuery } from '@/features/matches/hooks';
import { Header } from '@/components/common/Header';
import { MatchCard } from '@/components/common/MatchCard';
import { Empty } from '@/components/common/Empty';
import { SportType } from '@/types';

export default function CategoryMatchesScreen() {
  const { slug } = useLocalSearchParams<{ slug: SportType }>();

  const { data: matches = [], isLoading, isRefetching, refetch } = useMatchesQuery();

  const filteredMatches = useMemo(() => {
    return matches.filter((m) => m.sport === slug);
  }, [matches, slug]);

  const categoryName = useMemo(() => {
    if (!slug) return 'Sport Category';
    return slug.charAt(0).toUpperCase() + slug.slice(1);
  }, [slug]);

  return (
    <View className="flex-1 bg-[#ffffff] dark:bg-[#000000]">
      <Header title={categoryName.toUpperCase()} />

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#3C9FFE" />
        </View>
      ) : (
        <FlatList
          data={filteredMatches}
          keyExtractor={(item) => item.id}
          contentContainerClassName="py-3"
          renderItem={({ item }) => <MatchCard match={item} />}
          onRefresh={refetch}
          refreshing={isRefetching}
          ListEmptyComponent={
            <Empty
              message={`No active matches in ${categoryName}`}
              onRetry={refetch}
            />
          }
        />
      )}
    </View>
  );
}

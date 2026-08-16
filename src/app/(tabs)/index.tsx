import React, { useState, useMemo } from 'react';
import {
  View,
  FlatList,
  TextInput,
  Pressable,
  ActivityIndicator,
  Linking,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMatchesQuery, useCategoriesQuery } from '@/features/matches/hooks';
import { useAppStore } from '@/store/useAppStore';
import { BANNER_NOTICE } from '@/lib/constants';
import { Header } from '@/components/common/Header';
import { MatchCard } from '@/components/common/MatchCard';
import { CategoryIcon } from '@/components/common/CategoryIcon';
import { Chips, FilterStatus } from '@/components/common/Chips';
import { Empty } from '@/components/common/Empty';
import { ThemedText } from '@/components/themed-text';
import { SportType } from '@/types';

export default function HomeScreen() {
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);
  const isBannerDismissed = useAppStore((state) => state.isBannerDismissed);
  const dismissBanner = useAppStore((state) => state.dismissBanner);
  const favoriteMatches = useAppStore((state) => state.favoriteMatches);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';
  const textSecondaryColor = isDark ? '#B0B4BA' : '#60646C';

  // State controls
  const [selectedCategory, setSelectedCategory] = useState<SportType>('all');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Queries
  const { data: matches = [], isLoading: isLoadingMatches, isRefetching: isRefetchingMatches, refetch: refetchMatches } = useMatchesQuery();
  const { data: categories = [] } = useCategoriesQuery();

  // Banner press handler
  const handleBannerPress = () => {
    Linking.openURL(BANNER_NOTICE.TELEGRAM_LINK).catch((err) =>
      console.error("Couldn't open URL", err)
    );
  };

  // Filter & Search Logic
  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      // 1. Sport category check
      if (selectedCategory !== 'all' && match.sport !== selectedCategory) {
        return false;
      }

      // 2. Status filter check
      if (activeFilter === 'LIVE' && match.status !== 'LIVE') return false;
      if (activeFilter === 'UPCOMING' && match.status !== 'UPCOMING') return false;
      if (activeFilter === 'RECENT' && match.status !== 'FINISHED') return false;

      // 3. Favorites toggle check
      if (showFavoritesOnly && !favoriteMatches.includes(match.id)) return false;

      // 4. Search query check
      if (searchQuery.trim().length > 0) {
        const query = searchQuery.toLowerCase();
        const teamA = match.teamA.name.toLowerCase();
        const teamB = match.teamB.name.toLowerCase();
        const league = match.leagueName.toLowerCase();
        return teamA.includes(query) || teamB.includes(query) || league.includes(query);
      }

      return true;
    });
  }, [matches, selectedCategory, activeFilter, showFavoritesOnly, favoriteMatches, searchQuery]);

  // Compute counts for status chips
  const chipCounts = useMemo(() => {
    // Filter matches by current selected sport first
    const categoryMatches = selectedCategory === 'all'
      ? matches
      : matches.filter(m => m.sport === selectedCategory);

    return {
      ALL: categoryMatches.length,
      LIVE: categoryMatches.filter((m) => m.status === 'LIVE').length,
      UPCOMING: categoryMatches.filter((m) => m.status === 'UPCOMING').length,
      RECENT: categoryMatches.filter((m) => m.status === 'FINISHED').length,
    };
  }, [matches, selectedCategory]);

  return (
    <View className="flex-1 bg-[#ffffff] dark:bg-[#000000]">
      {/* Header */}
      <Header
        onSearchPress={() => setIsSearchActive(!isSearchActive)}
        showFavoritesOnly={showFavoritesOnly}
        onFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
      />

      {/* Notice Banner */}
      {!isBannerDismissed && (
        <View className={`flex-row items-center justify-between px-4 py-2.5 mx-4 mt-2 rounded-lg border border-[rgba(60,159,254,0.2)] ${isDark ? 'bg-[#1C3E66]' : 'bg-[#E6F0FA]'}`}>
          <Pressable onPress={handleBannerPress} className="flex-1 gap-[2px]">
            <ThemedText className={`text-xs font-bold ${isDark ? 'text-[#BADEFF]' : 'text-[#0054A6]'}`}>
              {BANNER_NOTICE.VERSION_TEXT}
            </ThemedText>
            <ThemedText className={`text-[11px] underline ${isDark ? 'text-[#E5F2FF]' : 'text-[#003E7A]'}`}>
              {BANNER_NOTICE.TELEGRAM_TEXT}
            </ThemedText>
          </Pressable>
          <Pressable onPress={dismissBanner} className="p-1">
            <Ionicons name="close" size={18} color={isDark ? '#BADEFF' : '#0054A6'} />
          </Pressable>
        </View>
      )}

      {/* Search Input field */}
      {isSearchActive && (
        <View className="flex-row items-center mx-4 my-2 px-3 h-10 rounded-lg bg-[rgba(150,150,150,0.1)] border-b border-[#F0F0F3] dark:border-[#212225]">
          <Ionicons name="search" size={18} color={textSecondaryColor} className="mr-2" />
          <TextInput
            placeholder="Search teams, league..."
            placeholderTextColor={textSecondaryColor}
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 text-sm h-full"
            style={{ color: isDark ? '#ffffff' : '#000000' }}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} className="p-1">
              <Ionicons name="close-circle" size={18} color={textSecondaryColor} />
            </Pressable>
          )}
        </View>
      )}

      {/* Categories Row */}
      <View>
        <CategoryIcon
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={(slug) => {
            setSelectedCategory(slug);
            setActiveFilter('ALL'); // Reset filter status upon category change
          }}
        />
      </View>

      {/* Filter Chips */}
      <View>
        <Chips
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={chipCounts}
        />
      </View>

      {/* Matches Feed */}
      {isLoadingMatches && !isRefetchingMatches ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#3C9FFE" />
        </View>
      ) : (
        <FlatList
          data={filteredMatches}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MatchCard match={item} />}
          refreshing={isRefetchingMatches}
          onRefresh={refetchMatches}
          contentContainerClassName="pb-6"
          ListEmptyComponent={
            <Empty
              message={
                searchQuery
                  ? `No matches matching "${searchQuery}"`
                  : showFavoritesOnly
                  ? 'No favorited matches in this category'
                  : 'No matches found for this filter'
              }
              onRetry={refetchMatches}
            />
          }
        />
      )}
    </View>
  );
}

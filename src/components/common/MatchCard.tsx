import React from 'react';
import { View, Pressable, useColorScheme } from 'react-native';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Match } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { LiveBadge } from '../match/LiveBadge';
import { ThemedText } from '../themed-text';

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  const router = useRouter();
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);
  const favoriteMatches = useAppStore((state) => state.favoriteMatches);
  const toggleFavoriteMatch = useAppStore((state) => state.toggleFavoriteMatch);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';
  const textSecondaryColor = isDark ? '#B0B4BA' : '#60646C';
  const isFavorited = favoriteMatches.includes(match.id);

  const handleCardPress = () => {
    router.push({
      pathname: '/match/[id]',
      params: { id: match.id },
    });
  };

  return (
    <Pressable
      onPress={handleCardPress}
      className="mx-4 my-1.5 p-3.5 rounded-xl border bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135] shadow-sm">
      {/* Top row: League Name, Elapsed time/Start time, Live status */}
      <View className="flex-row justify-between items-center border-b border-b-[rgba(150,150,150,0.1)] pb-2 mb-3">
        <View className="flex-1 mr-2">
          <ThemedText className="text-xs font-semibold" numberOfLines={1} themeColor="textSecondary">
            {match.leagueName}
          </ThemedText>
        </View>

        <View className="flex-row items-center gap-2">
          {match.status === 'LIVE' ? (
            <View className="flex-row items-center gap-1.5">
              <ThemedText className="text-[11px] font-bold text-[#FF2D55]" themeColor="text">
                {match.elapsedMinutes ? `${match.elapsedMinutes}'` : match.startTime}
              </ThemedText>
              <LiveBadge />
            </View>
          ) : (
            <ThemedText className="text-[11px] font-semibold" themeColor="textSecondary">
              {match.status === 'UPCOMING' ? `Starts: ${match.startTime}` : 'FT'}
            </ThemedText>
          )}

          <Pressable
            onPress={() => toggleFavoriteMatch(match.id)}
            className="p-0.5"
            hitSlop={8}>
            <Ionicons
              name={isFavorited ? 'star' : 'star-outline'}
              size={16}
              color={isFavorited ? '#FFCC00' : textSecondaryColor}
            />
          </Pressable>
        </View>
      </View>

      {/* Middle row: Team vs Team content */}
      <View className="flex-row items-center justify-between">
        {/* Team A */}
        <View className="flex-1 items-center gap-1.5">
          <Image
            source={{ uri: match.teamA.logoUrl }}
            className="w-11 h-11"
            contentFit="contain"
            cachePolicy="memory-disk"
          />
          <ThemedText className="text-xs text-center max-w-full" numberOfLines={1} type="smallBold">
            {match.teamA.name}
          </ThemedText>
        </View>

        {/* Score or VS */}
        <View className="w-[90px] items-center justify-center">
          {match.status === 'UPCOMING' ? (
            <View className="px-2.5 py-1 rounded-[12px] bg-[#E0E1E6] dark:bg-[#262930]">
              <ThemedText className="text-[10px] font-bold" themeColor="textSecondary">
                VS
              </ThemedText>
            </View>
          ) : (
            <View className="flex-row items-center justify-center gap-2">
              <ThemedText className="text-xl font-black">{match.scoreA}</ThemedText>
              <ThemedText className="text-base opacity-50">-</ThemedText>
              <ThemedText className="text-xl font-black">{match.scoreB}</ThemedText>
            </View>
          )}
        </View>

        {/* Team B */}
        <View className="flex-1 items-center gap-1.5">
          <Image
            source={{ uri: match.teamB.logoUrl }}
            className="w-11 h-11"
            contentFit="contain"
            cachePolicy="memory-disk"
          />
          <ThemedText className="text-xs text-center max-w-full" numberOfLines={1} type="smallBold">
            {match.teamB.name}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

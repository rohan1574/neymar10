import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useMatchDetailsQuery } from '@/features/matches/hooks';
import { useAppStore } from '@/store/useAppStore';
import { ThemedText } from '@/components/themed-text';
import { LiveBadge } from '@/components/match/LiveBadge';

type DetailsTab = 'SCORECARD' | 'STATS' | 'COMMENTARY' | 'LINKS';

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);
  const favoriteMatches = useAppStore((state) => state.favoriteMatches);
  const toggleFavoriteMatch = useAppStore((state) => state.toggleFavoriteMatch);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';
  const textSecondaryColor = isDark ? '#B0B4BA' : '#60646C';

  const { data: match, isLoading } = useMatchDetailsQuery(id);
  const isFavorited = favoriteMatches.includes(id);

  // Screen Tabs state
  const [activeTab, setActiveTab] = useState<DetailsTab>('SCORECARD');
  
  // Selected stream URL index
  const [selectedStreamIndex, setSelectedStreamIndex] = useState(0);

  // Setup Expo Video Player. It starts empty and the effect below loads the stream once the
  // match has loaded (creating it with the URL as well loaded the same stream twice on open).
  const streams = match?.streamUrls ?? [];
  const streamIndex = selectedStreamIndex < streams.length ? selectedStreamIndex : 0;
  const currentStreamUrl = streams[streamIndex]?.url || '';

  const player = useVideoPlayer(null, (p) => {
    p.loop = false;
  });

  // Load the selected stream (also when the user picks a different link)
  useEffect(() => {
    if (!currentStreamUrl) return;
    player.replaceAsync(currentStreamUrl).then(() => player.play()).catch(() => {});
  }, [currentStreamUrl, player]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-[#ffffff] dark:bg-[#000000]">
        <ActivityIndicator size="large" color="#3C9FFE" />
      </View>
    );
  }

  if (!match) {
    return (
      <View className="flex-1 justify-center items-center p-8 gap-4 bg-[#ffffff] dark:bg-[#000000]">
        <Ionicons name="alert-circle-outline" size={64} color={textSecondaryColor} />
        <ThemedText className="text-base text-center">Match not found or has expired.</ThemedText>
        <Pressable onPress={() => router.back()} className="bg-[#3C9FFE] px-6 py-3 rounded-lg">
          <ThemedText className="text-white font-bold">Go Back</ThemedText>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#ffffff] dark:bg-[#000000]" style={{ paddingTop: insets.top }}>
      {/* Video Player */}
      <View className="w-full aspect-video relative bg-black">
        {match.streamUrls && match.streamUrls.length > 0 ? (
          <VideoView
            style={{ width: '100%', height: '100%' }}
            player={player}
            fullscreenOptions={{ enable: true, orientation: "landscape" }}
            allowsPictureInPicture
          />
        ) : (
          <View className="flex-1 justify-center items-center gap-3">
            <Ionicons name="videocam-off" size={48} color="#FFFFFF" />
            <ThemedText className="text-white text-sm font-bold">No active streams for this match</ThemedText>
          </View>
        )}

        {/* Back and Favorite Header Overlays */}
        <View className="absolute top-3 left-0 right-0 flex-row justify-between px-4 z-20">
          <Pressable onPress={() => router.back()} className="bg-black/50 w-[38px] h-[38px] rounded-full justify-center items-center">
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Pressable onPress={() => toggleFavoriteMatch(match.id)} className="bg-black/50 w-[38px] h-[38px] rounded-full justify-center items-center">
            <Ionicons
              name={isFavorited ? 'star' : 'star-outline'}
              size={24}
              color={isFavorited ? '#FFCC00' : '#FFFFFF'}
            />
          </Pressable>
        </View>
      </View>

      {/* Match Heading Summary */}
      <View className="p-4 border-b border-b-[#F0F0F3] dark:border-b-[#212225]">
        <View className="flex-row justify-between items-center mb-3">
          <ThemedText className="text-xs font-bold" themeColor="textSecondary">
            {match.leagueName}
          </ThemedText>
          {match.status === 'LIVE' ? (
            <LiveBadge />
          ) : (
            <View className={`px-2 py-0.5 rounded ${isDark ? 'bg-[#2E3135]' : 'bg-[#E0E1E6]'}`}>
              <ThemedText className="text-[9px] font-bold" themeColor="textSecondary">
                {match.status}
              </ThemedText>
            </View>
          )}
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-1 items-center gap-2">
            <Image source={{ uri: match.teamA.logoUrl }} className="w-[54px] h-[54px]" contentFit="contain" />
            <ThemedText className="text-[13px] text-center max-w-full" type="smallBold" numberOfLines={1}>
              {match.teamA.name}
            </ThemedText>
          </View>

          <View className="w-[120px] items-center justify-center">
            {match.status === 'UPCOMING' ? (
              <ThemedText className="text-lg font-bold opacity-50">VS</ThemedText>
            ) : (
              <ThemedText className="text-[28px] font-black">
                {match.scoreA} - {match.scoreB}
              </ThemedText>
            )}
            {match.status === 'LIVE' && match.elapsedMinutes != null && (
              <ThemedText className="text-[11px] font-bold text-[#FF2D55] mt-1" themeColor="textSecondary">
                {match.elapsedMinutes}&apos; min
              </ThemedText>
            )}
          </View>

          <View className="flex-1 items-center gap-2">
            <Image source={{ uri: match.teamB.logoUrl }} className="w-[54px] h-[54px]" contentFit="contain" />
            <ThemedText className="text-[13px] text-center max-w-full" type="smallBold" numberOfLines={1}>
              {match.teamB.name}
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Details Tabs */}
      <View className="flex-row border-b border-b-[#F0F0F3] dark:border-b-[#212225]">
        {(['SCORECARD', 'STATS', 'COMMENTARY', 'LINKS'] as DetailsTab[]).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`flex-1 py-3.5 items-center border-b-2 ${
                isActive ? 'border-b-[#3C9FFE]' : 'border-b-transparent'
              }`}>
              <ThemedText
                className={`text-[11px] font-bold ${
                  isActive ? 'text-[#3C9FFE]' : 'text-[#60646C] dark:text-[#B0B4BA]'
                }`}>
                {tab === 'LINKS' ? 'STREAMS' : tab}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>

      {/* Tab Contents */}
      <ScrollView contentContainerClassName="p-4">
        {activeTab === 'SCORECARD' && (
          <View className="w-full">
            <View className="rounded-xl border p-4 bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]">
              <ThemedText type="smallBold" className="text-sm mb-3">Match Info</ThemedText>
              
              <View className="flex-row justify-between py-2 border-b border-b-[rgba(150,150,150,0.1)]">
                <ThemedText themeColor="textSecondary" className="text-xs">Venue</ThemedText>
                <ThemedText className="text-xs font-bold">{match.venue || 'Not specified'}</ThemedText>
              </View>

              <View className="flex-row justify-between py-2 border-b border-b-[rgba(150,150,150,0.1)]">
                <ThemedText themeColor="textSecondary" className="text-xs">Time</ThemedText>
                <ThemedText className="text-xs font-bold">{match.startTime}</ThemedText>
              </View>

              {match.referee && (
                <View className="flex-row justify-between py-2 border-b border-b-[rgba(150,150,150,0.1)]">
                  <ThemedText themeColor="textSecondary" className="text-xs">Referee</ThemedText>
                  <ThemedText className="text-xs font-bold">{match.referee}</ThemedText>
                </View>
              )}
            </View>

            <View className="rounded-xl border p-4 bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135] mt-3">
              <ThemedText type="smallBold" className="text-sm mb-3">Form & Record</ThemedText>
              <ThemedText className="text-xs text-center py-3" themeColor="textSecondary">
                Head-to-head records and recent team lineups will load here once the match starts.
              </ThemedText>
            </View>
          </View>
        )}

        {activeTab === 'STATS' && (
          <View className="w-full">
            <View className="rounded-xl border p-4 bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]">
              <ThemedText type="smallBold" className="text-sm mb-3">Match Statistics</ThemedText>
              
              {match.stats && match.stats.length > 0 ? (
                match.stats.map((stat) => {
                  // Bars are each side's share of the total, so "6 vs 4" fills 60% / 40%
                  const total = stat.valA + stat.valB;
                  const shareA = total > 0 ? (stat.valA / total) * 100 : 50;
                  return (
                    <View key={stat.name} className="my-2">
                      <View className="flex-row justify-between mb-1">
                        <ThemedText className="text-xs font-bold">{stat.valA}{stat.unit ?? ''}</ThemedText>
                        <ThemedText className="text-xs" themeColor="textSecondary">{stat.name}</ThemedText>
                        <ThemedText className="text-xs font-bold">{stat.valB}{stat.unit ?? ''}</ThemedText>
                      </View>
                      <View className="h-1.5 rounded-[3px] bg-[rgba(150,150,150,0.2)] flex-row overflow-hidden">
                        <View className="h-full bg-[#3C9FFE]" style={{ width: `${shareA}%` }} />
                        <View className="h-full bg-[#FF2D55]" style={{ width: `${100 - shareA}%` }} />
                      </View>
                    </View>
                  );
                })
              ) : (
                <ThemedText className="text-xs text-center py-3" themeColor="textSecondary">
                  Statistics are not available for this match yet.
                </ThemedText>
              )}
            </View>
          </View>
        )}

        {activeTab === 'COMMENTARY' && (
          <View className="w-full">
            {match.commentary && match.commentary.length > 0 ? (
              match.commentary.map((text, idx) => (
                <View key={idx} className="flex-row py-3 border-b border-b-[#F0F0F3] dark:border-b-[#212225] items-start gap-2">
                  <Ionicons name="chatbubble-ellipses-outline" size={16} color="#3C9FFE" className="mt-0.5" />
                  <ThemedText className="flex-1 text-xs leading-4">{text}</ThemedText>
                </View>
              ))
            ) : (
              <ThemedText className="text-xs text-center mt-6" themeColor="textSecondary">
                No commentary updates yet.
              </ThemedText>
            )}
          </View>
        )}

        {activeTab === 'LINKS' && (
          <View className="w-full">
            <ThemedText type="smallBold" className="text-sm mb-3">Select Stream Feed</ThemedText>
            {match.streamUrls && match.streamUrls.length > 0 ? (
              match.streamUrls.map((stream, idx) => {
                const isSelected = streamIndex === idx;
                return (
                  <Pressable
                    key={idx}
                    onPress={() => setSelectedStreamIndex(idx)}
                    className={
                      isSelected
                        ? 'flex-row items-center p-4 rounded-lg border my-1.5 gap-3 bg-[#3C9FFE] border-[#3C9FFE]'
                        : 'flex-row items-center p-4 rounded-lg border my-1.5 gap-3 bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]'
                    }>
                    <Ionicons
                      name="play-circle-outline"
                      size={20}
                      color={isSelected ? '#FFFFFF' : (isDark ? '#ffffff' : '#000000')}
                    />
                    <ThemedText
                      className={`text-[13px] font-bold ${
                        isSelected ? 'text-white' : 'text-black dark:text-white'
                      }`}>
                      {stream.name} ({stream.format})
                    </ThemedText>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" className="ml-auto" />
                    )}
                  </Pressable>
                );
              })
            ) : (
              <ThemedText themeColor="textSecondary">No streams available</ThemedText>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

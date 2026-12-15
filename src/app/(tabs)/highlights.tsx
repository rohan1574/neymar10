import React, { useState } from 'react';
import {
  View,
  FlatList,
  Pressable,
  ActivityIndicator,
  useColorScheme,
  Modal,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useHighlightsQuery } from '@/features/matches/hooks';
import { useAppStore } from '@/store/useAppStore';
import { Header } from '@/components/common/Header';
import { ThemedText } from '@/components/themed-text';
import { Highlight } from '@/types';

export default function HighlightsScreen() {
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);

  const isDark = theme === 'system' ? systemScheme === 'dark' : theme === 'dark';

  const { data: highlights = [], isLoading } = useHighlightsQuery();

  // Play states
  const [selectedVideo, setSelectedVideo] = useState<Highlight | null>(null);

  return (
    <View className="flex-1 bg-[#ffffff] dark:bg-[#000000]">
      <Header title="HIGHLIGHTS" />

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#3C9FFE" />
        </View>
      ) : (
        <FlatList
          data={highlights}
          keyExtractor={(item) => item.id}
          contentContainerClassName="p-4 gap-4"
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedVideo(item)}
              className="rounded-xl border overflow-hidden shadow-sm bg-[#F0F0F3] dark:bg-[#16171B] border-[#E0E1E6] dark:border-[#2E3135]">
              {/* Thumbnail Container */}
              <View className="h-[180px] w-full relative bg-black">
                <Image source={{ uri: item.thumbnailUrl }} className="w-full h-full opacity-85" contentFit="cover" cachePolicy="memory-disk" transition={150} />
                <View className="absolute inset-0 justify-center items-center bg-black/30">
                  <Ionicons name="play" size={32} color="#FFFFFF" />
                </View>
                <View className="absolute bottom-2 right-2 bg-black/75 px-1.5 py-0.5 rounded">
                  <ThemedText className="text-white text-[10px] font-bold">{item.duration}</ThemedText>
                </View>
              </View>

              {/* Title & Metadata */}
              <View className="p-3 gap-2">
                <ThemedText className="text-sm leading-[18px]" type="smallBold" numberOfLines={2}>
                  {item.title}
                </ThemedText>
                <View className="flex-row items-center justify-between">
                  <View className={`px-2 py-0.5 rounded ${isDark ? 'bg-[#1E3E66]' : 'bg-[#E6F0FA]'}`}>
                    <ThemedText className={`text-[9px] font-bold ${isDark ? 'text-[#BADEFF]' : 'text-[#0274DF]'}`}>
                      {item.sport.toUpperCase()}
                    </ThemedText>
                  </View>
                  <ThemedText className="text-[11px]" themeColor="textSecondary">
                    {item.date}
                  </ThemedText>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}

      {/* Basic Video Play Modal */}
      {selectedVideo && (
        <Modal
          visible={true}
          animationType="fade"
          transparent={true}
          onRequestClose={() => setSelectedVideo(null)}>
          <View className="flex-1 bg-black/85 justify-center items-center p-4">
            <View className="w-full max-w-[600px] rounded-2xl overflow-hidden bg-[#ffffff] dark:bg-[#000000]">
              <View className="flex-row items-center justify-between px-4 py-3 border-b border-b-[rgba(150,150,150,0.2)]">
                <ThemedText className="flex-1 mr-4 text-sm" type="smallBold" numberOfLines={1}>
                  {selectedVideo.title}
                </ThemedText>
                <Pressable onPress={() => setSelectedVideo(null)} className="p-1">
                  <Ionicons name="close" size={24} color={isDark ? '#ffffff' : '#000000'} />
                </Pressable>
              </View>

              <View className="w-full aspect-video bg-black">
                <HighlightPlayer url={selectedVideo.videoUrl} />
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

// Mounted only while the modal is open, so the video stops and is released when it closes
function HighlightPlayer({ url }: { url: string }) {
  const player = useVideoPlayer(url, (p) => {
    p.loop = false;
    p.play();
  });
  return (
    <VideoView
      style={{ width: '100%', height: '100%' }}
      player={player}
      fullscreenOptions={{ enable: true, orientation: "landscape" }}
      nativeControls
      // A SurfaceView can show only black inside an Android modal
      surfaceType="textureView"
    />
  );
}

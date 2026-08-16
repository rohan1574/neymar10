import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { ThemedText } from '../themed-text';

export function LiveBadge() {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.3, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      true
    );
  }, [opacity]);

  const animatedDotStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View className="flex-row items-center bg-[#FF2D55] px-2 py-0.5 rounded gap-1">
      <Animated.View className="w-1.5 h-1.5 rounded-full bg-white" style={animatedDotStyle} />
      <ThemedText className="text-[10px] font-bold text-white tracking-[0.5px]">LIVE</ThemedText>
    </View>
  );
}

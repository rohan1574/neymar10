import { useAppStore } from "@/store/useAppStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StatusBar, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "../themed-text";

interface HeaderProps {
  title?: string;
  onSearchPress?: () => void;
  showFavoritesOnly?: boolean;
  onFavoritesToggle?: () => void;
}

export function Header({
  title = "Neymar10",
  onSearchPress,
  showFavoritesOnly = false,
  onFavoritesToggle,
}: HeaderProps) {
  const systemScheme = useColorScheme();
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  // Real status bar / notch height instead of a fixed margin that is wrong on most phones
  const insets = useSafeAreaInsets();

  const isDark =
    theme === "system" ? systemScheme === "dark" : theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <View className="flex-row items-center justify-between px-4 pb-2 border-b z-10 bg-[#ffffff] dark:bg-[#000000] border-[#F0F0F3] dark:border-[#212225]"
      style={{ paddingTop: insets.top + 8, minHeight: insets.top + 56 }}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <View className="flex-row items-center">
        <ThemedText className="text-[22px] font-black tracking-[1.5px] text-[#0274DF] dark:text-[#3C9FFE]">
          {title}
        </ThemedText>
      </View>

      <View className="flex-row items-center gap-2">
        {onFavoritesToggle && (
          <Pressable
            onPress={onFavoritesToggle}
            className="p-[6px] rounded-[20px]"
          >
            <Ionicons
              name={showFavoritesOnly ? "star" : "star-outline"}
              size={22}
              color={
                showFavoritesOnly ? "#FFCC00" : isDark ? "#ffffff" : "#000000"
              }
            />
          </Pressable>
        )}

        {onSearchPress && (
          <Pressable onPress={onSearchPress} className="p-[6px] rounded-[20px]">
            <Ionicons
              name="search-outline"
              size={22}
              color={isDark ? "#ffffff" : "#000000"}
            />
          </Pressable>
        )}

        <Pressable onPress={toggleTheme} className="p-[6px] rounded-[20px]">
          <Ionicons
            name={isDark ? "sunny-outline" : "moon-outline"}
            size={22}
            color={isDark ? "#ffffff" : "#000000"}
          />
        </Pressable>
      </View>
    </View>
  );
}

import { useAppStore } from "@/store/useAppStore";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StatusBar, useColorScheme, View } from "react-native";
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

  const isDark =
    theme === "system" ? systemScheme === "dark" : theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <View className="flex-row items-center justify-between px-4 border-b z-10 ios:h-[88px] android:h-[64px] ios:pt-[44px] android:pt-[12px] h-[64px] pt-[12px] mt-12 bg-[#ffffff] dark:bg-[#000000] border-[#F0F0F3] dark:border-[#212225]">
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

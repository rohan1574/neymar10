import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserSession {
  token: string | null;
  username: string | null;
}

interface AppState {
  // Theme state
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;

  // Favorites state
  favoriteTeams: string[]; // Team IDs
  toggleFavoriteTeam: (teamId: string) => void;
  
  favoriteMatches: string[]; // Match IDs
  toggleFavoriteMatch: (matchId: string) => void;

  // Modal / Bottom sheet states
  activeModal: string | null;
  setActiveModal: (modalId: string | null) => void;

  // User info
  session: UserSession;
  login: (username: string, token: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark', // Default to Dark mode like reference image
      setTheme: (theme) => set({ theme }),

      favoriteTeams: [],
      toggleFavoriteTeam: (teamId) =>
        set((state) => ({
          favoriteTeams: state.favoriteTeams.includes(teamId)
            ? state.favoriteTeams.filter((id) => id !== teamId)
            : [...state.favoriteTeams, teamId],
        })),

      favoriteMatches: [],
      toggleFavoriteMatch: (matchId) =>
        set((state) => ({
          favoriteMatches: state.favoriteMatches.includes(matchId)
            ? state.favoriteMatches.filter((id) => id !== matchId)
            : [...state.favoriteMatches, matchId],
        })),

      activeModal: null,
      setActiveModal: (modalId) => set({ activeModal: modalId }),

      session: { token: null, username: null },
      login: (username, token) => set({ session: { username, token } }),
      logout: () => set({ session: { username: null, token: null } }),
    }),
    {
      name: 'neymar10-app-storage',
      // Settings saved under the old name are read once, so users keep their theme and favourites
      storage: createJSONStorage(() => ({
        getItem: async (name: string) =>
          (await AsyncStorage.getItem(name)) ?? (await AsyncStorage.getItem('sportzfy-app-storage')),
        setItem: (name: string, value: string) => AsyncStorage.setItem(name, value),
        removeItem: (name: string) => AsyncStorage.removeItem(name),
      })),
      // Only real settings are saved: an open modal must not reopen on the next launch
      partialize: (state) => ({
        theme: state.theme,
        favoriteTeams: state.favoriteTeams,
        favoriteMatches: state.favoriteMatches,
        session: state.session,
      }),
    }
  )
);

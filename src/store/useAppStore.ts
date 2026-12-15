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

  // Banner notice state
  isBannerDismissed: boolean;
  dismissBanner: () => void;
  resetBanner: () => void;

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

      isBannerDismissed: false,
      dismissBanner: () => set({ isBannerDismissed: true }),
      resetBanner: () => set({ isBannerDismissed: false }),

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
      name: 'sportzfy-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Only real settings are saved: an open modal must not reopen on the next launch
      partialize: (state) => ({
        theme: state.theme,
        isBannerDismissed: state.isBannerDismissed,
        favoriteTeams: state.favoriteTeams,
        favoriteMatches: state.favoriteMatches,
        session: state.session,
      }),
    }
  )
);

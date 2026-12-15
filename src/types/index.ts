export type SportType = 'all' | 'cricket' | 'football' | 'tennis' | 'motorsports' | 'wrestling';

export interface SportCategory {
  id: string;
  name: string;
  slug: SportType;
  count: number;
  iconName: string; // vector icon name (e.g. from Ionicons / FontAwesome)
}

export interface Team {
  id: string;
  name: string;
  logoUrl: string;
}

export interface StreamSource {
  name: string;
  url: string;
  format: 'HLS' | 'MP4' | 'WEB';
}

export interface Match {
  id: string;
  sport: SportType;
  leagueName: string;
  teamA: Team;
  teamB: Team;
  scoreA: number;
  scoreB: number;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  startTime: string; // ISO String or readable format
  elapsedMinutes?: number;
  streamUrls: StreamSource[];
  commentary?: string[];
  venue?: string;
  referee?: string;
  stats?: MatchStat[];
}

export interface MatchStat {
  name: string; // e.g. "Possession"
  valA: number;
  valB: number;
  unit?: string; // e.g. "%"
}

export interface Highlight {
  id: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  sport: SportType;
  date: string;
}

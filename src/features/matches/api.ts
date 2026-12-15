import axiosInstance from '@/lib/axios';
import { API_CONFIG } from '@/lib/constants';
import { Match, SportCategory, Highlight } from '@/types';

// ==========================================
// 1. MOCK DATA DEFINITIONS
// ==========================================

const MOCK_CATEGORIES: SportCategory[] = [
  { id: 'all', name: 'All', slug: 'all', count: 25, iconName: 'list' },
  { id: 'cricket', name: 'Cricket', slug: 'cricket', count: 3, iconName: 'fitness' },
  { id: 'football', name: 'Football', slug: 'football', count: 14, iconName: 'football' },
  { id: 'tennis', name: 'Tennis', slug: 'tennis', count: 1, iconName: 'tennisball' },
  { id: 'motorsports', name: 'Motorsports', slug: 'motorsports', count: 2, iconName: 'speedometer' },
  { id: 'wrestling', name: 'Wrestling', slug: 'wrestling', count: 5, iconName: 'trophy' },
];

const MOCK_STREAMS = {
  SINTEL_HLS: 'https://demo.unified-streaming.com/k8s/live/stable/sintel.smil/.m3u8',
  TEARS_OF_STEEL_HLS: 'https://demo.unified-streaming.com/k8s/live/stable/tears-of-steel.smil/.m3u8',
  BIG_BUCK_BUNNY_MP4: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
};

// Generates dynamic scores for live matches
let liveMatchScores = {
  'live-1': { scoreA: 5, scoreB: 4 }, // ONE Friday Fights
  'live-2': { scoreA: 1, scoreB: 2 }, // Tennis ATP & WTA (sets/games)
  'live-3': { scoreA: 2, scoreB: 1 }, // Braunschweig vs Bochum
  'live-4': { scoreA: 0, scoreB: 2 }, // Kiel vs St. Pauli
  'live-5': { scoreA: 3, scoreB: 3 }, // Cagliari vs Arezzo
  'live-6': { scoreA: 1, scoreB: 1 }, // Al Hilal vs Al Nassr
};

// Background interval to simulate changing live scores every few seconds
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    // Add random points to cricket, football or tennis live scores
    liveMatchScores['live-1'].scoreA += Math.random() > 0.8 ? 1 : 0;
    liveMatchScores['live-1'].scoreB += Math.random() > 0.8 ? 1 : 0;
    
    if (Math.random() > 0.9) {
      liveMatchScores['live-3'].scoreA += 1;
    }
    if (Math.random() > 0.9) {
      liveMatchScores['live-3'].scoreB += 1;
    }
    if (Math.random() > 0.9) {
      liveMatchScores['live-4'].scoreA += 1;
    }
    if (Math.random() > 0.9) {
      liveMatchScores['live-5'].scoreA += 1;
    }
  }, 8000);
}

const MOCK_MATCHES = (): Match[] => [
  {
    id: 'live-1',
    sport: 'wrestling',
    leagueName: 'ONE Friday Fights',
    teamA: { id: 'team-w1', name: 'Friday Fights A', logoUrl: 'https://img.icons8.com/color/96/boxing-glove.png' },
    teamB: { id: 'team-w2', name: 'Friday Fights B', logoUrl: 'https://img.icons8.com/color/96/boxing-glove.png' },
    scoreA: liveMatchScores['live-1'].scoreA,
    scoreB: liveMatchScores['live-1'].scoreB,
    status: 'LIVE',
    startTime: '06:23:18',
    elapsedMinutes: 45,
    streamUrls: [
      { name: 'Stream 1 (HLS)', url: MOCK_STREAMS.SINTEL_HLS, format: 'HLS' },
      { name: 'Stream 2 (SD)', url: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4, format: 'MP4' }
    ],
    commentary: [
      'Round 2: Extreme action in the ring!',
      'Round 1: Fighter A lands a solid hook.',
      'Match started: High energy crowd gathered.'
    ],
    venue: 'Lumpinee Boxing Stadium, Bangkok'
  },
  {
    id: 'live-2',
    sport: 'tennis',
    leagueName: 'Tennis | ATP & WTA',
    teamA: { id: 'team-t1', name: 'ATP Player', logoUrl: 'https://img.icons8.com/color/96/tennis.png' },
    teamB: { id: 'team-t2', name: 'WTA Player', logoUrl: 'https://img.icons8.com/color/96/tennisball.png' },
    scoreA: liveMatchScores['live-2'].scoreA,
    scoreB: liveMatchScores['live-2'].scoreB,
    status: 'LIVE',
    startTime: '03:23:18',
    elapsedMinutes: 120,
    streamUrls: [
      { name: 'Court 1 Live', url: MOCK_STREAMS.TEARS_OF_STEEL_HLS, format: 'HLS' }
    ],
    commentary: [
      'Deuce: Great baseline rally!',
      'Break Point saved by WTA Player.',
      'First set won by ATP Player (6-4).'
    ],
    venue: 'Wimbledon Center Court'
  },
  {
    id: 'live-3',
    sport: 'football',
    leagueName: 'Football | 2. Bundesliga',
    teamA: { id: 'team-f1', name: 'Braunschweig', logoUrl: 'https://img.icons8.com/color/96/football-shirt.png' },
    teamB: { id: 'team-f2', name: 'Bochum', logoUrl: 'https://img.icons8.com/color/96/football-shirt.png' },
    scoreA: liveMatchScores['live-3'].scoreA,
    scoreB: liveMatchScores['live-3'].scoreB,
    status: 'LIVE',
    startTime: '01:53:18',
    elapsedMinutes: 78,
    streamUrls: [
      { name: 'Main Stream (HLS)', url: MOCK_STREAMS.SINTEL_HLS, format: 'HLS' },
      { name: 'Alternative Stream', url: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4, format: 'MP4' }
    ],
    commentary: [
      '75\': Yellow card for Braunschweig defender.',
      '68\': GOAL! Bochum pulls one back with a beautiful header.',
      '45\': Half time whistle blows. Score 2-0.'
    ],
    stats: [
      { name: 'Possession', valA: 54, valB: 46, unit: '%' },
      { name: 'Shots on Target', valA: 6, valB: 4 },
      { name: 'Fouls Committed', valA: 12, valB: 14 },
      { name: 'Yellow Cards', valA: 1, valB: 2 },
      { name: 'Corners', valA: 5, valB: 3 },
    ],
    venue: 'Eintracht-Stadion'
  },
  {
    id: 'live-4',
    sport: 'football',
    leagueName: 'Football | 2. Bundesliga',
    teamA: { id: 'team-f3', name: 'Kiel', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    teamB: { id: 'team-f4', name: 'St. Pauli', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    scoreA: liveMatchScores['live-4'].scoreA,
    scoreB: liveMatchScores['live-4'].scoreB,
    status: 'LIVE',
    startTime: '01:53:18',
    elapsedMinutes: 62,
    streamUrls: [
      { name: 'Stadium Live', url: MOCK_STREAMS.TEARS_OF_STEEL_HLS, format: 'HLS' }
    ],
    commentary: [
      '55\': St. Pauli scores! Double lead now!',
      '30\': Kiel hits the post! Unbelievable miss.',
      '01\': Kick-off! High tension derby in Germany.'
    ],
    venue: 'Holstein-Stadion'
  },
  {
    id: 'live-5',
    sport: 'football',
    leagueName: 'Football | Coppa Italia',
    teamA: { id: 'team-f5', name: 'Cagliari', logoUrl: 'https://img.icons8.com/color/96/football-shirt.png' },
    teamB: { id: 'team-f6', name: 'Arezzo', logoUrl: 'https://img.icons8.com/color/96/football-shirt.png' },
    scoreA: liveMatchScores['live-5'].scoreA,
    scoreB: liveMatchScores['live-5'].scoreB,
    status: 'LIVE',
    startTime: '01:53:18',
    elapsedMinutes: 89,
    streamUrls: [
      { name: 'Coppa Stream 1', url: MOCK_STREAMS.SINTEL_HLS, format: 'HLS' }
    ],
    commentary: [
      '88\': Cagliari equalizes! What a thriller!',
      '72\': Arezzo penalty scored by their captain.',
      '12\': Early goal for Cagliari.'
    ],
    venue: 'Sardegna Arena'
  },
  {
    id: 'live-6',
    sport: 'football',
    leagueName: 'Football | Saudi Pro League',
    teamA: { id: 'team-f7', name: 'Al Hilal', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    teamB: { id: 'team-f8', name: 'Al Nassr', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    scoreA: liveMatchScores['live-6'].scoreA,
    scoreB: liveMatchScores['live-6'].scoreB,
    status: 'LIVE',
    startTime: '01:53:18',
    elapsedMinutes: 15,
    streamUrls: [
      { name: 'SPL Broadcast', url: MOCK_STREAMS.TEARS_OF_STEEL_HLS, format: 'HLS' }
    ],
    commentary: [
      '10\': Save by Al Nassr goalkeeper.',
      '05\': Strong start by Al Hilal in possession.',
      '00\': Match has started in Riyadh!'
    ],
    venue: 'King Fahd International Stadium'
  },
  {
    id: 'upcoming-1',
    sport: 'cricket',
    leagueName: 'T20 International Series',
    teamA: { id: 'team-c1', name: 'Bangladesh', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    teamB: { id: 'team-c2', name: 'India', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    scoreA: 0,
    scoreB: 0,
    status: 'UPCOMING',
    startTime: '18:30:00', // Today at 6:30 PM
    streamUrls: [
      { name: 'Cricket Stream 1', url: MOCK_STREAMS.SINTEL_HLS, format: 'HLS' }
    ],
    venue: 'Sher-e-Bangla National Cricket Stadium'
  },
  {
    id: 'upcoming-2',
    sport: 'cricket',
    leagueName: 'IPL T20 League',
    teamA: { id: 'team-c3', name: 'Kolkata KR', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    teamB: { id: 'team-c4', name: 'Mumbai Indians', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    scoreA: 0,
    scoreB: 0,
    status: 'UPCOMING',
    startTime: '20:00:00',
    streamUrls: [
      { name: 'IPL Premium Live', url: MOCK_STREAMS.SINTEL_HLS, format: 'HLS' }
    ],
    venue: 'Eden Gardens, Kolkata'
  },
  {
    id: 'upcoming-3',
    sport: 'motorsports',
    leagueName: 'Formula 1 Grand Prix',
    teamA: { id: 'team-m1', name: 'Red Bull Racing', logoUrl: 'https://img.icons8.com/color/96/f1-car.png' },
    teamB: { id: 'team-m2', name: 'Ferrari F1', logoUrl: 'https://img.icons8.com/color/96/f1-car.png' },
    scoreA: 0,
    scoreB: 0,
    status: 'UPCOMING',
    startTime: '21:00:00',
    streamUrls: [
      { name: 'F1 Live (HLS)', url: MOCK_STREAMS.TEARS_OF_STEEL_HLS, format: 'HLS' }
    ],
    venue: 'Monza Circuit, Italy'
  },
  {
    id: 'recent-1',
    sport: 'football',
    leagueName: 'UEFA Champions League',
    teamA: { id: 'team-f9', name: 'Real Madrid', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    teamB: { id: 'team-f10', name: 'Manchester City', logoUrl: 'https://img.icons8.com/color/96/soccer-ball.png' },
    scoreA: 3,
    scoreB: 2,
    status: 'FINISHED',
    startTime: 'Yesterday',
    streamUrls: [],
    commentary: [
      '90+5\': Full time! Real Madrid wins a historic match.',
      '88\': GOAL! Real Madrid takes the lead via a late penalty.',
      '45\': Score tied at 1-1.'
    ],
    stats: [
      { name: 'Possession', valA: 54, valB: 46, unit: '%' },
      { name: 'Shots on Target', valA: 6, valB: 4 },
      { name: 'Fouls Committed', valA: 12, valB: 14 },
      { name: 'Yellow Cards', valA: 1, valB: 2 },
      { name: 'Corners', valA: 5, valB: 3 },
    ],
    venue: 'Santiago Bernabéu'
  },
  {
    id: 'recent-2',
    sport: 'cricket',
    leagueName: 'ICC ODI World Cup',
    teamA: { id: 'team-c5', name: 'Australia', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    teamB: { id: 'team-c6', name: 'England', logoUrl: 'https://img.icons8.com/color/96/cricket.png' },
    scoreA: 312, // Australia score
    scoreB: 285, // England score
    status: 'FINISHED',
    startTime: '2 days ago',
    streamUrls: [],
    venue: 'Melbourne Cricket Ground'
  }
];

const MOCK_HIGHLIGHTS: Highlight[] = [
  {
    id: 'high-1',
    title: 'Football: Real Madrid vs Man City [3-2] Extended Highlights',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=60',
    videoUrl: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4,
    duration: '09:45',
    sport: 'football',
    date: 'Yesterday'
  },
  {
    id: 'high-2',
    title: 'Cricket: Australia vs England ICC WC Thriller Highlights',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531415080290-bc98545bab3c?w=600&auto=format&fit=crop&q=60',
    videoUrl: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4,
    duration: '15:20',
    sport: 'cricket',
    date: '2 days ago'
  },
  {
    id: 'high-3',
    title: 'Tennis: Wimbledon Final Historic Moments',
    thumbnailUrl: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=60',
    videoUrl: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4,
    duration: '05:12',
    sport: 'tennis',
    date: '3 days ago'
  },
  {
    id: 'high-4',
    title: 'Motorsports: Monaco GP Best Overtakes',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=60',
    videoUrl: MOCK_STREAMS.BIG_BUCK_BUNNY_MP4,
    duration: '08:05',
    sport: 'motorsports',
    date: '1 week ago'
  }
];

// ==========================================
// 2. EXPORTED NETWORK API CALLS
// ==========================================

export const getMatches = async (): Promise<Match[]> => {
  if (API_CONFIG.USE_MOCK_DATA) {
    // Return mock data with simulated delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_MATCHES();
  }
  
  // Real RapidAPI call
  const response = await axiosInstance.get('/matches'); // Replace with actual API endpoint structure
  return response.data;
};

export const getMatchById = async (id: string): Promise<Match | null> => {
  if (API_CONFIG.USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const match = MOCK_MATCHES().find((m) => m.id === id);
    return match || null;
  }

  const response = await axiosInstance.get(`/matches/${id}`);
  return response.data;
};

export const getCategories = async (): Promise<SportCategory[]> => {
  if (API_CONFIG.USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return MOCK_CATEGORIES;
  }

  const response = await axiosInstance.get('/categories');
  return response.data;
};

export const getHighlights = async (): Promise<Highlight[]> => {
  if (API_CONFIG.USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return MOCK_HIGHLIGHTS;
  }

  const response = await axiosInstance.get('/highlights');
  return response.data;
};

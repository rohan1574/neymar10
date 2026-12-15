import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMatches, getMatchById, getCategories, getHighlights } from './api';
import { REFRESH_INTERVALS } from '@/lib/constants';

export const useMatchesQuery = () => {
  return useQuery({
    queryKey: ['matches'],
    queryFn: getMatches,
    // Automatically refetch match list every 10 seconds to keep live scores updated
    refetchInterval: REFRESH_INTERVALS.LIVE_MATCHES,
  });
};

export const useMatchDetailsQuery = (id: string) => {
  return useQuery({
    queryKey: ['match', id],
    queryFn: () => getMatchById(id),
    enabled: !!id,
    // Refetch live match details automatically every 10 seconds if active
    refetchInterval: (query) => {
      const match = query.state.data;
      return match?.status === 'LIVE' ? REFRESH_INTERVALS.LIVE_MATCHES : false;
    },
  });
};

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 10, // 10 minutes cache for categories
  });
};

export const useHighlightsQuery = () => {
  return useQuery({
    queryKey: ['highlights'],
    queryFn: getHighlights,
    staleTime: 1000 * 60 * 5, // 5 minutes cache for highlights
  });
};

/**
 * Categories with their badge counts taken from the real match list (live + upcoming
 * matches), instead of the fixed numbers the categories come with.
 */
export const useCategoriesWithCounts = () => {
  const { data: categories = [] } = useCategoriesQuery();
  // Same cache as useMatchesQuery, but this screen doesn't start its own 10-second refresh
  const { data: matches = [] } = useQuery({ queryKey: ['matches'], queryFn: getMatches });

  return useMemo(() => {
    const active = matches.filter((m) => m.status !== 'FINISHED');
    return categories.map((c) => ({
      ...c,
      count: c.slug === 'all' ? active.length : active.filter((m) => m.sport === c.slug).length,
    }));
  }, [categories, matches]);
};

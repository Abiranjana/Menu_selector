import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';

export function useTodayMeals() {
  return useQuery({
    queryKey: ['history', 'today'],
    queryFn: async () => {
      const res = await api.get('/history/today');
      return res.data.today;
    },
    staleTime: 1000 * 60 * 2,
  });
}

export function useClearTodayMeals() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await api.delete('/history/today');
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

export function useWeekMeals(startDate) {
  return useQuery({
    queryKey: ['history', 'week', startDate],
    queryFn: async () => {
      const url = startDate ? `/history/week?start_date=${startDate}` : '/history/week';
      const res = await api.get(url);
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
  });
}

export function useWeekStats(startDate) {
  return useQuery({
    queryKey: ['history', 'stats', startDate],
    queryFn: async () => {
      const url = startDate ? `/history/stats?start_date=${startDate}` : '/history/stats';
      const res = await api.get(url);
      return res.data.stats;
    },
    staleTime: 1000 * 60 * 2,
  });
}

export function useConfirmMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/history/confirm', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

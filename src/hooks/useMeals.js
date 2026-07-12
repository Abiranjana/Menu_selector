import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';

// ── Categories ───────────────────────────────────────
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await api.get('/categories');
      return res.data.categories;
    },
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

// ── Meals ────────────────────────────────────────────
export function useMeals(filters = {}) {
  return useQuery({
    queryKey: ['meals', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          params.set(key, val);
        }
      });
      const res = await api.get(`/meals?${params.toString()}`);
      return res.data.meals;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useMeal(id) {
  return useQuery({
    queryKey: ['meal', id],
    queryFn: async () => {
      const res = await api.get(`/meals/${id}`);
      return res.data.meal;
    },
    enabled: !!id,
  });
}

export function useCreateMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/meals', data);
      return res.data.meal;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] });
    },
  });
}

export function useUpdateMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }) => {
      const res = await api.put(`/meals/${id}`, data);
      return res.data.meal;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] });
    },
  });
}

// ── Recommendations ──────────────────────────────────
export function useGenerateRecommendation() {
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/recommendations/generate', data);
      return res.data;
    },
  });
}

export function useGenerateSides() {
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/recommendations/sides', data);
      return res.data.sides;
    },
  });
}

// ── Preferences ──────────────────────────────────────
export function usePreferences() {
  return useQuery({
    queryKey: ['preferences'],
    queryFn: async () => {
      const res = await api.get('/preferences');
      return res.data.preferences;
    },
  });
}

export function useSavePreferences() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.put('/preferences', data);
      return res.data.preferences;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['preferences'] });
    },
  });
}

// ── Explore ──────────────────────────────────────────
export function useExploreAdd() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/explore/add', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });
}

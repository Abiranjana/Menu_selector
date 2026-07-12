import { useMutation } from '@tanstack/react-query';
import api from '../lib/api';
import useAuthStore from '../stores/authStore';

export function useSignup() {
  const login = useAuthStore((s) => s.login);

  return useMutation({
    mutationFn: async ({ name, email, password }) => {
      const res = await api.post('/auth/signup', { name, email, password });
      return res.data;
    },
    onSuccess: (data) => {
      login(data.token, data.user, false);
    },
  });
}

export function useLogin() {
  const login = useAuthStore((s) => s.login);

  return useMutation({
    mutationFn: async ({ email, password }) => {
      const res = await api.post('/auth/login', { email, password });
      return res.data;
    },
    onSuccess: (data) => {
      login(data.token, data.user, data.hasPreferences);
    },
  });
}

export function useGetMe() {
  const updateUser = useAuthStore((s) => s.updateUser);

  return useMutation({
    mutationFn: async () => {
      const res = await api.get('/auth/me');
      return res.data;
    },
    onSuccess: (data) => {
      updateUser(data.user);
    },
  });
}

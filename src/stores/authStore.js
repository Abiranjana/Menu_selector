import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('mealmind_user') || 'null'),
  token: localStorage.getItem('mealmind_token') || null,
  hasPreferences: JSON.parse(localStorage.getItem('mealmind_has_prefs') || 'false'),

  login: (token, user, hasPreferences = false) => {
    localStorage.setItem('mealmind_token', token);
    localStorage.setItem('mealmind_user', JSON.stringify(user));
    localStorage.setItem('mealmind_has_prefs', JSON.stringify(hasPreferences));
    set({ token, user, hasPreferences });
  },

  setHasPreferences: (val) => {
    localStorage.setItem('mealmind_has_prefs', JSON.stringify(val));
    set({ hasPreferences: val });
  },

  updateUser: (user) => {
    localStorage.setItem('mealmind_user', JSON.stringify(user));
    set({ user });
  },

  logout: () => {
    localStorage.removeItem('mealmind_token');
    localStorage.removeItem('mealmind_user');
    localStorage.removeItem('mealmind_has_prefs');
    set({ user: null, token: null, hasPreferences: false });
  },

  isAuthenticated: () => !!get().token,
}));

export default useAuthStore;

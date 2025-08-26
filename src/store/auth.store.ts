import { create } from "zustand";

interface AuthState {
  accessToken: string | null;
}
type AuthAction = {
  setAccessToken: (newAccessToken: string | null) => void;
  reset: () => void;
};
export const useAuthStore = create<AuthState & AuthAction>((set) => ({
  accessToken: "", //initial state?
  setAccessToken: (newAccessToken) => set({ accessToken: newAccessToken }),
  getAccessToken: () => ({
    accessToken: useAuthStore.getState().accessToken,
  }),
  reset: () =>
    set({
      accessToken: null,
    }),
}));

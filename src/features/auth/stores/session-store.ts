"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ApiError, clearApiAccessToken, setApiAccessToken } from "@/features/api";
import { refreshSession } from "../api/auth-api";
import { SESSION_SNAPSHOT_STORAGE_KEY } from "../constants/session-snapshot";
import type { AuthStatus, AuthUser } from "../types";

type SessionState = {
  accessToken: string | null;
  user: AuthUser | null;
  status: AuthStatus;
  hasHydrated: boolean;
  isRevalidating: boolean;
  bootstrapResolved: boolean;
  verifiedAt: number | null;
  setSession: (input: { accessToken: string; user: AuthUser }) => void;
  setUser: (user: AuthUser | null) => void;
  setGuest: () => void;
  clearSession: () => void;
  setHasHydrated: (value: boolean) => void;
  setRevalidating: (value: boolean) => void;
  setBootstrapResolved: (value: boolean) => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      status: "unknown",
      hasHydrated: false,
      isRevalidating: false,
      bootstrapResolved: false,
      verifiedAt: null,
      setSession: ({ accessToken, user }) => {
        setApiAccessToken(accessToken);
        set({
          accessToken,
          user,
          status: "authenticated",
          verifiedAt: Date.now(),
          isRevalidating: false,
        });
      },
      setUser: (user) => {
        set({ user, status: user ? "authenticated" : "guest" });
      },
      setGuest: () => {
        clearApiAccessToken();
        set({
          accessToken: null,
          user: null,
          status: "guest",
          verifiedAt: null,
          isRevalidating: false,
        });
      },
      clearSession: () => {
        clearApiAccessToken();
        set({
          accessToken: null,
          user: null,
          status: "guest",
          verifiedAt: null,
          isRevalidating: false,
        });
      },
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setRevalidating: (isRevalidating) => set({ isRevalidating }),
      setBootstrapResolved: (bootstrapResolved) => set({ bootstrapResolved }),
    }),
    {
      name: SESSION_SNAPSHOT_STORAGE_KEY,
      partialize: (state) => ({
        status: state.status,
        user: state.user,
        verifiedAt: state.verifiedAt,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

function applySessionAttribute(status: AuthStatus) {
  const root = document.documentElement;
  if (status === "authenticated") root.setAttribute("data-session", "signed-in");
  else root.removeAttribute("data-session");
}

async function followOtherTab() {
  await useSessionStore.persist.rehydrate();
  const { status, accessToken, setSession, setGuest } = useSessionStore.getState();

  if (status === "guest" && accessToken) {
    setGuest();
    return;
  }
  if (status !== "authenticated" || accessToken) return;

  try {
    setSession(await refreshSession());
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) setGuest();
  }
}

if (typeof window !== "undefined") {
  applySessionAttribute(useSessionStore.getState().status);
  useSessionStore.subscribe((state) => applySessionAttribute(state.status));
  window.addEventListener("storage", (event) => {
    if (event.key === SESSION_SNAPSHOT_STORAGE_KEY) void followOtherTab();
  });
}

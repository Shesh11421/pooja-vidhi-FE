"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ApiError,
  apiRequest,
  clearAuthToken,
  getAuthToken,
  setAuthToken,
} from "@/lib/api";
import type { AuthUser, Role } from "@/lib/auth";

type RegisterInput = {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: "user" | "pandit";
  city?: string;
};

type AuthResponse = {
  token: string;
  user: AuthUser;
};

type RegisterResponse = {
  message?: string;
  details?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  ready: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ error?: string; user?: AuthUser }>;
  register: (
    input: RegisterInput
  ) => Promise<{ error?: string; message?: string; details?: string }>;
  verifyEmail: (
    token: string
  ) => Promise<{ error?: string; user?: AuthUser }>;
  sendPasswordReset: (email: string) => Promise<{ error?: string }>;
  resetPassword: (
    token: string,
    newPassword: string
  ) => Promise<{ error?: string }>;
  changePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  is: (role: Role | Role[]) => boolean;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "The request failed";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const token = getAuthToken();

    if (!token) {
      void Promise.resolve().then(() => {
        if (active) setReady(true);
      });
      return () => {
        active = false;
      };
    }

    apiRequest<{ user: AuthUser }>("/auth/me")
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser);
      })
      .catch((error: unknown) => {
        if (error instanceof ApiError && error.status === 401) {
          clearAuthToken();
        } else {
          console.error("Could not restore the signed-in user:", error);
        }
      })
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const establishSession = useCallback((result: AuthResponse) => {
    setAuthToken(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const result = await apiRequest<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      return { user: establishSession(result) };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  }, [establishSession]);

  const register = useCallback(async (input: RegisterInput) => {
    try {
      const result = await apiRequest<RegisterResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          ...input,
          name: input.name.trim(),
          email: input.email.trim(),
          phone: input.phone.trim(),
          city: input.city?.trim() ?? "",
        }),
      });
      return {
        message:
          typeof result?.message === "string" ? result.message : undefined,
        details:
          typeof result?.details === "string" ? result.details : undefined,
      };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  }, []);

  const verifyEmail = useCallback(async (token: string) => {
    try {
      const result = await apiRequest<AuthResponse>("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ token }),
      });
      return { user: establishSession(result) };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  }, [establishSession]);

  const sendPasswordReset = useCallback(async (email: string) => {
    try {
      await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: email.trim() }),
      });
      return {};
    } catch (error) {
      return { error: errorMessage(error) };
    }
  }, []);

  const resetPassword = useCallback(
    async (token: string, newPassword: string) => {
      try {
        await apiRequest("/auth/reset-password", {
          method: "POST",
          body: JSON.stringify({ token, newPassword }),
        });
        return {};
      } catch (error) {
        return { error: errorMessage(error) };
      }
    },
    []
  );

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      try {
        await apiRequest("/auth/change-password", {
          method: "POST",
          body: JSON.stringify({ currentPassword, newPassword }),
        });
        return {};
      } catch (error) {
        return { error: errorMessage(error) };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    clearAuthToken();
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!getAuthToken()) {
      setUser(null);
      return;
    }

    try {
      const result = await apiRequest<{ user: AuthUser }>("/auth/me");
      setUser(result.user);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        clearAuthToken();
        setUser(null);
        return;
      }
      throw error;
    }
  }, []);

  const is = useCallback(
    (role: Role | Role[]) => {
      if (!user) return false;
      const roles = Array.isArray(role) ? role : [role];
      return roles.includes(user.role);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      ready,
      login,
      register,
      verifyEmail,
      sendPasswordReset,
      resetPassword,
      changePassword,
      logout,
      is,
      refreshProfile,
    }),
    [
      user,
      ready,
      login,
      register,
      verifyEmail,
      sendPasswordReset,
      resetPassword,
      changePassword,
      logout,
      is,
      refreshProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

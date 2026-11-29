import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { DBUser, UserRole } from "@/types/database";

export type OAuthProvider = "google" | "github";

interface AuthContextType {
  session: Session | null;
  user: DBUser | null;
  role: UserRole | null;
  loading: boolean;
  signInWithProvider: (provider: OAuthProvider, redirectPath?: string) => Promise<void>;
  signInWithGoogle: (redirectPath?: string) => Promise<void>;
  signInWithGitHub: (redirectPath?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  role: null,
  loading: true,
  signInWithProvider: async () => {},
  signInWithGoogle: async () => {},
  signInWithGitHub: async () => {},
  signOut: async () => {},
  refreshProfile: async () => {},
});

const metadataName = (sess: Session) =>
  (sess.user.user_metadata?.full_name as string | undefined) ??
  (sess.user.user_metadata?.name as string | undefined) ??
  (sess.user.user_metadata?.user_name as string | undefined) ??
  sess.user.email ??
  "Boss of AI Member";

const metadataAvatar = (sess: Session) =>
  (sess.user.user_metadata?.avatar_url as string | undefined) ??
  (sess.user.user_metadata?.picture as string | undefined) ??
  null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<DBUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrCreateUser = async (sess: Session, retries = 2) => {
    const resolvedName = metadataName(sess);
    const resolvedAvatar = metadataAvatar(sess);

    if (!isSupabaseConfigured()) {
      // Mock local fallback user if Supabase env vars not configured yet
      setUser({
        id: sess.user.id,
        email: sess.user.email ?? "member@bossofai.org",
        name: resolvedName,
        role: "student",
        institution: "Brain GYM Academic Node",
        avatar: resolvedAvatar,
        points: 100,
        stage: "Stage 1",
        badge: "Brain GYM Active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      return;
    }

    for (let i = 0; i < retries; i++) {
      try {
        const { data: existing, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", sess.user.id)
          .single();

        if (existing && !error) {
          setUser(existing as DBUser);
          return;
        }

        if (i === 0) {
          await supabase.from("users").upsert(
            {
              id: sess.user.id,
              email: sess.user.email ?? "",
              name: resolvedName,
              role: "student",
              avatar: resolvedAvatar,
              points: 50,
              stage: "Stage 1",
              badge: "Brain GYM Cadet",
            },
            { onConflict: "id", ignoreDuplicates: true }
          );
        }
      } catch (err) {
        console.warn("User profile fetch retry:", err);
      }

      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  };

  const refreshProfile = async () => {
    if (!session || !isSupabaseConfigured()) return;
    try {
      const { data } = await supabase.from("users").select("*").eq("id", session.user.id).single();
      if (data) setUser(data as DBUser);
    } catch (err) {
      console.error("Failed to refresh profile:", err);
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session: sess } }) => {
      setSession(sess);
      if (sess) {
        fetchOrCreateUser(sess).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, sess) => {
      setSession(sess);
      if (sess) {
        await fetchOrCreateUser(sess);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signInWithProvider = async (provider: OAuthProvider, redirectPath?: string) => {
    const target = redirectPath ?? `${window.location.pathname}${window.location.search}`;
    sessionStorage.setItem("auth_redirect", target);

    if (!isSupabaseConfigured()) {
      const label = provider === "github" ? "GitHub" : "Google";
      const mockSession = {
        user: {
          id: `demo-${provider}-123`,
          email: `demo.${provider}@bossofai.org`,
          user_metadata: { full_name: `Demo Member (${label})`, avatar_url: null },
        },
      } as unknown as Session;
      setSession(mockSession);
      await fetchOrCreateUser(mockSession);
      return;
    }

    const options: {
      redirectTo: string;
      scopes?: string;
      queryParams?: Record<string, string>;
    } = {
      redirectTo: `${window.location.origin}/auth/callback`,
    };

    if (provider === "google") {
      options.queryParams = { access_type: "offline", prompt: "consent" };
    } else if (provider === "github") {
      options.scopes = "read:user user:email";
    }

    const { error } = await supabase.auth.signInWithOAuth({ provider, options });

    if (error) {
      console.error(`${provider} sign in error:`, error.message);
      throw error;
    }
  };

  const signInWithGoogle = (redirectPath?: string) => signInWithProvider("google", redirectPath);
  const signInWithGitHub = (redirectPath?: string) => signInWithProvider("github", redirectPath);

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        role: user?.role ?? null,
        loading,
        signInWithProvider,
        signInWithGoogle,
        signInWithGitHub,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

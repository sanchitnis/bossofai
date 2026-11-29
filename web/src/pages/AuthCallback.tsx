import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { OrbitCrownMark } from "@/components/site/BrandMark";

export const AuthCallback: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      navigate("/", { replace: true });
      return;
    }

    let handled = false;
    const handleRedirect = () => {
      if (handled) return;
      handled = true;
      const redirect = sessionStorage.getItem("auth_redirect") || "/portal";
      sessionStorage.removeItem("auth_redirect");
      navigate(redirect, { replace: true });
    };

    // Check immediate session if already resolved
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        handleRedirect();
      }
    });

    // Listen for auth state change in case code exchange completes asynchronously
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        handleRedirect();
      }
    });

    // Fallback timer if authentication fails or is cancelled
    const timeout = setTimeout(() => {
      if (!handled) {
        navigate("/", { replace: true });
      }
    }, 5000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-foreground">
      <OrbitCrownMark className="h-12 w-12" />
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin text-foreground" aria-hidden />
        <span>Completing sign-in…</span>
      </div>
    </div>
  );
};

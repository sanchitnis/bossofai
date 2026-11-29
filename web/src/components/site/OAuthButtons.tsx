import React from "react";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { OAuthProvider } from "@/contexts/AuthContext";

export const GoogleIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4 shrink-0" }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="currentColor"
      d="M21.35 11.1H12v3.2h5.35c-.25 1.45-1.55 4.25-5.35 4.25-3.22 0-5.85-2.66-5.85-5.95s2.63-5.95 5.85-5.95c1.84 0 3.07.78 3.77 1.45l2.57-2.48C16.7 4.1 14.56 3.2 12 3.2 7.03 3.2 3 7.23 3 12.2s4.03 9 9 9c5.2 0 8.65-3.65 8.65-8.8 0-.6-.07-1.05-.15-1.3z"
    />
  </svg>
);

interface OAuthButtonsProps {
  onSelect: (provider: OAuthProvider) => void | Promise<void>;
  googleLabel?: string;
  githubLabel?: string;
  layout?: "stack" | "row";
  disabled?: boolean;
}

/**
 * Shared Google + GitHub OAuth sign-in / registration buttons.
 */
export const OAuthButtons: React.FC<OAuthButtonsProps> = ({
  onSelect,
  googleLabel = "Continue with Google",
  githubLabel = "Continue with GitHub",
  layout = "stack",
  disabled = false,
}) => (
  <div className={layout === "row" ? "grid gap-2.5 sm:grid-cols-2" : "space-y-2.5"}>
    <Button
      type="button"
      variant="accent"
      className="w-full"
      disabled={disabled}
      onClick={() => onSelect("google")}
    >
      <GoogleIcon />
      {googleLabel}
    </Button>
    <Button
      type="button"
      variant="outline"
      className="w-full"
      disabled={disabled}
      onClick={() => onSelect("github")}
    >
      <Github className="h-4 w-4 shrink-0" aria-hidden />
      {githubLabel}
    </Button>
  </div>
);

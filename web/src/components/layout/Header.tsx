import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { ChevronDown, Github, LogIn, LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DepthToggle } from "@/components/site/Depth";
import { OrbitCrownMark } from "@/components/site/BrandMark";
import { GoogleIcon } from "@/components/site/OAuthButtons";

const roleLinks = [
  { label: "Students", to: "/students" },
  { label: "Faculty", to: "/faculty" },
  { label: "Institutions", to: "/institutions" },
  { label: "Practitioners", to: "/practitioners" },
  { label: "Teachers", to: "/teachers" },
  { label: "AI agents", to: "/agents" },
];

const moreLinks = [
  { label: "PROdiGYM (Gym for Brain)", to: "/prodigym" },
  { label: "Microlearning", to: "/learn#microlearning" },
  { label: "Study guide", to: "/learn" },
  { label: "Learning Hub", to: "/learn/", external: true },
  { label: "Quests", to: "/quests" },
  { label: "Toolkit", to: "/toolkit" },
  { label: "AI Hub", to: "/aihub/" },
  { label: "Open ideas", to: "/ideas" },
  { label: "T.R.A.C.K. framework", to: "/framework" },
  { label: "How we teach", to: "/pedagogy" },
  { label: "Safety", to: "/safety" },
  { label: "Evidence", to: "/evidence" },
  { label: "Leaderboard", to: "/leaderboard" },
];

const Logo: React.FC = () => (
  <Link to="/" className="group flex items-center gap-2.5" aria-label="Boss of AI home">
    <OrbitCrownMark className="h-9 w-9 shrink-0" animateNodes />
    <span className="whitespace-nowrap font-heading text-xl font-extrabold tracking-tight">
      Boss of <span className="mark-lime">AI</span>
    </span>
  </Link>
);

export const Header: React.FC = () => {
  const { user, signInWithProvider, signOut } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [location.pathname]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors ${
      isActive ? "bg-foreground text-background" : "hover:bg-accent hover:text-accent-foreground"
    }`;

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-50 border-b-2 border-foreground bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {roleLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold hover:bg-accent hover:text-accent-foreground">
                More <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              {moreLinks.map((l) => (
                <DropdownMenuItem key={l.to} asChild>
                  {'external' in l && l.external ? (
                    <a href={l.to}>{l.label}</a>
                  ) : (
                    <Link to={l.to}>{l.label}</Link>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="flex items-center gap-2">
          <DepthToggle className="hidden sm:inline-flex" />
          <Button
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hidden rounded-full sm:block" aria-label="Account menu">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.avatar || undefined} alt={user.name || "Member"} />
                    <AvatarFallback>{(user.name || "U").charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-sm font-semibold leading-none">{user.name}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/portal">
                    <User className="mr-2 h-4 w-4" /> My portal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                  <LogIn className="h-3.5 w-3.5" /> Sign in <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel className="label-mono text-muted-foreground">Continue with</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => signInWithProvider("google")}>
                  <GoogleIcon className="mr-2 h-4 w-4" /> Google
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => signInWithProvider("github")}>
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link to="/join">Join free</Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t-2 border-foreground bg-background xl:hidden">
          <div className="container mx-auto space-y-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {[...roleLinks, ...moreLinks].map((l) =>
                'external' in l && l.external ? (
                  <a
                    key={l.to}
                    href={l.to}
                    className="brut-sm rounded-lg px-3 py-2 text-sm font-semibold hover:bg-accent hover:text-accent-foreground"
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="brut-sm rounded-lg px-3 py-2 text-sm font-semibold hover:bg-accent hover:text-accent-foreground"
                  >
                    {l.label}
                  </Link>
                )
              )}
            </div>
            <div className="flex items-center justify-between gap-3">
              <DepthToggle />
              <div className="flex flex-wrap gap-2">
                {!user && (
                  <>
                    <Button variant="outline" size="sm" onClick={() => signInWithProvider("google")}>
                      <GoogleIcon className="h-3.5 w-3.5" /> Google
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => signInWithProvider("github")}>
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </Button>
                  </>
                )}
                <Button asChild variant="accent" size="sm">
                  <Link to="/join">Join free</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

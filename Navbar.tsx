import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingCart, Heart, User, Menu, X, Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const links = [
  { to: "/", label: "Home" },
  { to: "/restaurants", label: "Restaurants" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
];

export function Navbar() {
  const { count } = useCart();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${scrolled ? "glass-strong" : "glass"} border-b border-border/40`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)] btn-glow">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-black tracking-tight">
            Crave<span className="gradient-text">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden h-10 w-10 place-items-center rounded-full border border-border/60 bg-secondary/50 text-foreground hover:text-primary sm:grid"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-secondary/50 text-foreground hover:text-primary"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link
                to="/profile"
                className="hidden h-10 w-10 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary sm:grid"
                aria-label="Profile"
              >
                <User className="h-5 w-5" />
              </Link>
              <button
                onClick={signOut}
                className="hidden rounded-full border border-border/60 bg-secondary/50 px-4 py-2 text-sm font-medium hover:text-primary md:inline-flex"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground btn-glow md:inline-flex"
            >
              Sign in
            </Link>
          )}
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-secondary/50 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-strong border-t border-border/40 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-primary/10 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/wishlist" className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-primary/10">Wishlist</Link>
            {user ? (
              <>
                <Link to="/profile" className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-primary/10">Profile</Link>
                <button onClick={signOut} className="rounded-xl px-4 py-3 text-left text-sm font-medium hover:bg-primary/10">Sign out</button>
              </>
            ) : (
              <Link to="/login" className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground btn-glow">
                Sign in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

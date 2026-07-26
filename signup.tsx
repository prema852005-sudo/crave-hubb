import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Flame, Mail, Lock, User } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account — CraveHub" },
      { name: "description", content: "Sign up for CraveHub — order from top restaurants, track live, and save favorites." },
      { property: "og:title", content: "Create account — CraveHub" },
      { property: "og:description", content: "Join CraveHub in seconds." },
    ],
  }),
  component: SignUp,
});

function SignUp() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: { full_name: name },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome to CraveHub!");
    nav({ to: "/" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)]"><Flame className="h-5 w-5 text-primary-foreground" /></div>
            <span className="text-xl font-black">Crave<span className="gradient-text">Hub</span></span>
          </Link>
          <h1 className="text-3xl font-black">Create your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Start ordering in seconds.</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name</span>
              <div className="glass-strong flex items-center gap-2 rounded-2xl px-4 py-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <input required value={name} onChange={(e) => setName(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="Alex Chen" />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
              <div className="glass-strong flex items-center gap-2 rounded-2xl px-4 py-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="you@table.com" />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</span>
              <div className="glass-strong flex items-center gap-2 rounded-2xl px-4 py-3">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="At least 6 characters" />
              </div>
            </label>
            <button disabled={loading} className="w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground btn-glow disabled:opacity-60">
              {loading ? "Creating..." : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-semibold text-primary">Sign in</Link>
          </p>
        </div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <img src="https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=1400&q=80" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-black/40 to-black/80" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <h2 className="max-w-md text-4xl font-black leading-tight">Join the club. Skip the wait.</h2>
          <p className="mt-4 max-w-md text-white/70">Exclusive drops, faster reorders, and one-tap checkout.</p>
        </div>
      </div>
    </div>
  );
}

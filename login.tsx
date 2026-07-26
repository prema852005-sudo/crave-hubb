import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Flame, Mail, Lock } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — CraveHub" },
      { name: "description", content: "Sign in to your CraveHub account to order, track, and save your favorites." },
      { property: "og:title", content: "Sign in — CraveHub" },
      { property: "og:description", content: "Access your CraveHub account." },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    nav({ to: "/" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <img src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1400&q=80" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-primary/40" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)]"><Flame className="h-5 w-5" /></div>
            <span className="text-xl font-black">Crave<span className="gradient-text">Hub</span></span>
          </div>
          <h2 className="mt-8 max-w-md text-4xl font-black leading-tight">Good food. Delivered like it matters.</h2>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 lg:hidden">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)]"><Flame className="h-5 w-5 text-primary-foreground" /></div>
            <span className="text-xl font-black">Crave<span className="gradient-text">Hub</span></span>
          </Link>
          <h1 className="text-3xl font-black">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to continue your food journey.</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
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
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="••••••••" />
              </div>
            </label>
            <button disabled={loading} className="w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground btn-glow disabled:opacity-60">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to CraveHub? <Link to="/signup" className="font-semibold text-primary">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { User, Package, LogOut, MapPin } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & orders — CraveHub" },
      { name: "description", content: "Your CraveHub profile and order history." },
      { property: "og:title", content: "Profile — CraveHub" },
      { property: "og:description", content: "Manage your account and orders." },
    ],
  }),
  component: Profile,
});

function Profile() {
  const { user, loading } = useAuth();

  const { data: orders } = useQuery({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  if (loading) return <Layout><div className="mx-auto max-w-5xl px-4 py-24 text-center text-muted-foreground">Loading...</div></Layout>;

  if (!user)
    return (
      <Layout>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center">
          <User className="mx-auto h-14 w-14 text-primary" />
          <h1 className="mt-4 text-3xl font-black">Sign in to your account</h1>
          <Link to="/login" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">Sign in</Link>
        </section>
      </Layout>
    );

  const name = (user.user_metadata as { full_name?: string })?.full_name ?? user.email?.split("@")[0];

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-strong flex flex-wrap items-center gap-6 rounded-3xl p-8">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)] text-3xl font-black text-primary-foreground">
            {(name ?? "?").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black">{name}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          <button
            onClick={async () => { await supabase.auth.signOut(); toast.success("Signed out"); }}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:text-primary"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-black">Order history</h2>
          <div className="mt-6 space-y-4">
            {(orders ?? []).length === 0 && (
              <div className="glass rounded-3xl p-10 text-center text-muted-foreground">
                <Package className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-3">No orders yet. Time to eat!</p>
                <Link to="/restaurants" className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground btn-glow">Browse restaurants</Link>
              </div>
            )}
            {(orders ?? []).map((o) => (
              <div key={o.id} className="glass rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Order #{o.id.slice(0, 8)}</div>
                    <div className="mt-1 text-lg font-bold">{o.restaurant_name}</div>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {o.address}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black">${Number(o.total).toFixed(2)}</div>
                    <span className={`mt-1 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      o.status === "delivered" ? "bg-emerald-500/20 text-emerald-400" : "bg-primary/20 text-primary"
                    }`}>
                      {o.status}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  {(o.items as Array<{ name: string; quantity: number }>).map((i, idx) => (
                    <span key={idx} className="rounded-full border border-border px-3 py-1">{i.quantity} × {i.name}</span>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <Link to="/tracking" search={{ id: o.id }} className="text-sm font-semibold text-primary hover:underline">Track order →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, ChefHat, Bike, Package, MapPin } from "lucide-react";
import { z } from "zod";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/tracking")({
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Track your order — CraveHub" },
      { name: "description", content: "Live order tracking on CraveHub." },
      { property: "og:title", content: "Track your order — CraveHub" },
      { property: "og:description", content: "Follow your delivery live." },
    ],
  }),
  component: Tracking,
});

const steps = [
  { key: "confirmed", label: "Order confirmed", icon: CheckCircle2 },
  { key: "preparing", label: "Kitchen is cooking", icon: ChefHat },
  { key: "out_for_delivery", label: "Out for delivery", icon: Bike },
  { key: "delivered", label: "Delivered", icon: Package },
];

function Tracking() {
  const { id } = Route.useSearch();
  const { user } = useAuth();

  const { data: order } = useQuery({
    queryKey: ["order", id],
    enabled: !!id && !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").eq("id", id!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const status = order?.status ?? "preparing";
  const currentIdx = Math.max(1, steps.findIndex((s) => s.key === status));

  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black">Order tracking</h1>
        <p className="mt-2 text-muted-foreground">Follow your food from kitchen to door.</p>

        {!id && (
          <div className="glass-strong mt-10 rounded-3xl p-10 text-center">
            <MapPin className="mx-auto h-12 w-12 text-primary" />
            <p className="mt-3">Place an order to see live tracking here.</p>
            <Link to="/restaurants" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">Order now</Link>
          </div>
        )}

        {id && order && (
          <>
            <div className="glass-strong mt-8 rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Order #{order.id.slice(0, 8)}</div>
                  <div className="mt-1 text-2xl font-black">{order.restaurant_name}</div>
                </div>
                <div className="text-right">
                  <div className="gradient-text text-3xl font-black">${Number(order.total).toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground">Est. arrival · 25 min</div>
                </div>
              </div>
            </div>

            <div className="glass mt-6 rounded-3xl p-6 sm:p-8">
              <div className="relative flex justify-between">
                <div className="absolute top-6 left-6 right-6 h-1 rounded-full bg-border/60">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(currentIdx / (steps.length - 1)) * 100}%` }} />
                </div>
                {steps.map((s, i) => {
                  const done = i <= currentIdx;
                  const Icon = s.icon;
                  return (
                    <div key={s.key} className="relative flex flex-col items-center gap-3">
                      <div className={`grid h-12 w-12 place-items-center rounded-full border-2 ${done ? "border-primary bg-primary text-primary-foreground btn-glow" : "border-border bg-secondary text-muted-foreground"}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className={`text-center text-[11px] font-semibold ${done ? "text-foreground" : "text-muted-foreground"}`}>
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass mt-6 rounded-3xl p-6">
              <h3 className="font-bold">Delivery to</h3>
              <p className="mt-2 text-sm text-muted-foreground">{order.address}</p>
              <p className="text-sm text-muted-foreground">{order.phone}</p>
            </div>
          </>
        )}
      </section>
    </Layout>
  );
}

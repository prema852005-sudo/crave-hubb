import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search, Zap, ShieldCheck, Truck, Sparkles, ArrowRight, Star } from "lucide-react";
import { Layout } from "@/components/Layout";
import { RestaurantCard } from "@/components/RestaurantCard";
import { supabase } from "@/integrations/supabase/client";
import type { Restaurant } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CraveHub — Smart Food Ordering & Delivery" },
      { name: "description", content: "Order from the city's best restaurants with live tracking, chef-crafted meals, and fast delivery." },
      { property: "og:title", content: "CraveHub — Smart Food Ordering" },
      { property: "og:description", content: "Discover local restaurants and order in seconds." },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "Pizza", emoji: "🍕" },
  { name: "Burgers", emoji: "🍔" },
  { name: "Sushi", emoji: "🍣" },
  { name: "Indian", emoji: "🍛" },
  { name: "Healthy", emoji: "🥗" },
  { name: "Desserts", emoji: "🍰" },
  { name: "Drinks", emoji: "🥤" },
  { name: "Steakhouse", emoji: "🥩" },
];

const testimonials = [
  { name: "Maya R.", role: "Foodie", text: "The tracking is silky smooth and every order arrives hot. CraveHub is my go-to now.", rating: 5 },
  { name: "Daniel K.", role: "Chef", text: "As a chef I appreciate the presentation. Restaurants clearly care about the details here.", rating: 5 },
  { name: "Priya S.", role: "Designer", text: "Best food-ordering UI I've used. Fast, clean and the app just works.", rating: 5 },
];

function Home() {
  const { data: restaurants } = useQuery({
    queryKey: ["restaurants"],
    queryFn: async () => {
      const { data, error } = await supabase.from("restaurants").select("*").order("rating", { ascending: false });
      if (error) throw error;
      return data as Restaurant[];
    },
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[color:var(--primary-glow)]/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28 lg:px-8">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Now delivering in your city
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Crave it.
              <br />
              <span className="gradient-text">We deliver it.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Discover chef-crafted meals from the city's best kitchens. Order in seconds, track live, and eat like royalty — all in one app.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="glass-strong mt-8 flex items-center gap-2 rounded-full p-2"
            >
              <Search className="ml-3 h-5 w-5 text-muted-foreground" />
              <input
                placeholder="Search restaurants, cuisines, dishes..."
                className="flex-1 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-muted-foreground"
              />
              <Link
                to="/restaurants"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground btn-glow"
              >
                Search
              </Link>
            </form>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /> 30-min average</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Verified kitchens</div>
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Live tracking</div>
            </div>
          </div>

          <div className="relative">
            <div className="animate-float glass-strong overflow-hidden rounded-[2rem] shadow-[var(--shadow-elegant)]">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80"
                alt="Beautifully plated food"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="glass-strong absolute -bottom-6 -left-6 hidden rounded-2xl p-4 shadow-[var(--shadow-glow)] sm:block">
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80" className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <div className="text-xs text-muted-foreground">Delivered in</div>
                  <div className="text-xl font-black">22 min</div>
                </div>
              </div>
            </div>
            <div className="glass-strong absolute -right-4 top-8 hidden rounded-2xl p-4 sm:block">
              <div className="flex items-center gap-2 text-amber-400"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /></div>
              <div className="text-xs text-muted-foreground">2,300+ reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-2xl font-black">Browse by craving</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {categories.map((c) => (
            <Link key={c.name} to="/restaurants" className="glass card-hover flex flex-col items-center gap-2 rounded-2xl p-4">
              <div className="text-3xl">{c.emoji}</div>
              <div className="text-xs font-semibold">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black">Featured restaurants</h2>
            <p className="text-sm text-muted-foreground">Handpicked spots our team is craving right now.</p>
          </div>
          <Link to="/restaurants" className="hidden items-center gap-1 text-sm font-semibold text-primary sm:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(restaurants ?? []).slice(0, 6).map((r) => (
            <RestaurantCard key={r.id} r={r} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-8 sm:p-12">
          <h2 className="text-3xl font-black">How CraveHub works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Pick your kitchen", d: "Browse curated restaurants from around your neighborhood." },
              { n: "02", t: "Order in seconds", d: "Save favorites, one-tap reorders, secure checkout." },
              { n: "03", t: "Track live delivery", d: "Real-time updates from kitchen to your door." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border/40 p-6">
                <div className="gradient-text text-4xl font-black">{s.n}</div>
                <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-3xl font-black">Loved by hungry humans</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="glass card-hover rounded-3xl p-6">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
              <div className="mt-6">
                <div className="font-bold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[color:var(--primary-glow)] p-10 sm:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
          <h2 className="max-w-2xl text-4xl font-black text-primary-foreground sm:text-5xl">
            Hungry? Your next meal is 3 taps away.
          </h2>
          <p className="mt-4 max-w-xl text-primary-foreground/80">
            Join thousands ordering from the city's best kitchens on CraveHub.
          </p>
          <Link to="/restaurants" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3 text-sm font-bold text-foreground">
            Start ordering <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

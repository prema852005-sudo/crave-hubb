import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Clock, MapPin, Search, Star } from "lucide-react";
import { Layout } from "@/components/Layout";
import { FoodCard } from "@/components/FoodCard";
import { supabase } from "@/integrations/supabase/client";
import type { Food, Restaurant } from "@/lib/types";

export const Route = createFileRoute("/menu/$restaurantId")({
  head: () => ({
    meta: [
      { title: "Menu — CraveHub" },
      { name: "description", content: "Explore the menu and order chef-crafted meals with live tracking." },
      { property: "og:title", content: "Menu — CraveHub" },
      { property: "og:description", content: "Order from this restaurant on CraveHub." },
    ],
  }),
  component: Menu,
});

function Menu() {
  const { restaurantId } = Route.useParams();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const { data: restaurant } = useQuery({
    queryKey: ["restaurant", restaurantId],
    queryFn: async () => {
      const { data, error } = await supabase.from("restaurants").select("*").eq("id", restaurantId).maybeSingle();
      if (error) throw error;
      return data as Restaurant | null;
    },
  });

  const { data: foods } = useQuery({
    queryKey: ["foods", restaurantId],
    queryFn: async () => {
      const { data, error } = await supabase.from("foods").select("*").eq("restaurant_id", restaurantId).order("category");
      if (error) throw error;
      return data as Food[];
    },
  });

  const cats = ["All", ...Array.from(new Set((foods ?? []).map((f) => f.category)))];
  const filtered = (foods ?? []).filter((f) => {
    const okC = cat === "All" || f.category === cat;
    const okQ = !q || (f.name + (f.description ?? "")).toLowerCase().includes(q.toLowerCase());
    return okC && okQ;
  });

  if (!restaurant) {
    return (
      <Layout>
        <div className="mx-auto max-w-5xl px-4 py-24 text-center text-muted-foreground">Loading menu...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="relative h-72 overflow-hidden sm:h-96">
        <img src={restaurant.cover_url} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
        <div className="absolute inset-x-0 top-4 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link to="/restaurants" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Link>
        </div>
      </section>

      <section className="mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                {restaurant.cuisine}
              </span>
              <h1 className="mt-3 text-4xl font-black sm:text-5xl">{restaurant.name}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">{restaurant.description}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-emerald-400 text-emerald-400" /> {restaurant.rating} rating</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {restaurant.delivery_time}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {restaurant.address}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="glass flex items-center gap-2 rounded-full p-2">
          <Search className="ml-3 h-5 w-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes..." className="flex-1 bg-transparent px-2 py-2.5 text-sm outline-none" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${cat === c ? "bg-primary text-primary-foreground btn-glow" : "glass hover:text-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((f) => (
            <FoodCard key={f.id} food={f} restaurant={{ id: restaurant.id, name: restaurant.name }} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

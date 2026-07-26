import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search } from "lucide-react";
import { Layout } from "@/components/Layout";
import { RestaurantCard } from "@/components/RestaurantCard";
import { supabase } from "@/integrations/supabase/client";
import type { Restaurant } from "@/lib/types";

export const Route = createFileRoute("/restaurants")({
  head: () => ({
    meta: [
      { title: "Restaurants — CraveHub" },
      { name: "description", content: "Browse the city's top-rated restaurants and order in seconds." },
      { property: "og:title", content: "Restaurants — CraveHub" },
      { property: "og:description", content: "Discover restaurants near you." },
    ],
  }),
  component: Restaurants,
});

function Restaurants() {
  const [q, setQ] = useState("");
  const [cuisine, setCuisine] = useState<string>("All");

  const { data, isLoading } = useQuery({
    queryKey: ["restaurants"],
    queryFn: async () => {
      const { data, error } = await supabase.from("restaurants").select("*").order("rating", { ascending: false });
      if (error) throw error;
      return data as Restaurant[];
    },
  });

  const cuisines = ["All", ...Array.from(new Set((data ?? []).map((r) => r.cuisine)))];
  const filtered = (data ?? []).filter((r) => {
    const okC = cuisine === "All" || r.cuisine === cuisine;
    const okQ = !q || (r.name + r.cuisine + r.address).toLowerCase().includes(q.toLowerCase());
    return okC && okQ;
  });

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black sm:text-5xl">Restaurants</h1>
        <p className="mt-2 max-w-xl text-muted-foreground">Discover top-rated kitchens delivering right now.</p>

        <div className="glass-strong mt-8 flex items-center gap-2 rounded-full p-2">
          <Search className="ml-3 h-5 w-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search restaurants..." className="flex-1 bg-transparent px-2 py-2.5 text-sm outline-none" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {cuisines.map((c) => (
            <button
              key={c}
              onClick={() => setCuisine(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                cuisine === c ? "bg-primary text-primary-foreground btn-glow" : "glass hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass aspect-[16/13] animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => <RestaurantCard key={r.id} r={r} />)}
            {filtered.length === 0 && (
              <div className="glass col-span-full rounded-3xl p-10 text-center text-muted-foreground">
                No restaurants match your search.
              </div>
            )}
          </div>
        )}
      </section>
    </Layout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import type { Food } from "@/lib/types";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — CraveHub" },
      { name: "description", content: "Your saved favorite dishes on CraveHub." },
      { property: "og:title", content: "Wishlist — CraveHub" },
      { property: "og:description", content: "Your saved favorites." },
    ],
  }),
  component: Wishlist,
});

function Wishlist() {
  const { user, loading } = useAuth();
  const { add } = useCart();
  const qc = useQueryClient();

  const { data } = useQuery({
    queryKey: ["wishlist", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("wishlists")
        .select("id, food_id, foods (id, restaurant_id, name, description, price, image_url, category, rating, is_best_seller, is_veg, restaurants(name))")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data as Array<{ id: string; food_id: string; foods: Food & { restaurants: { name: string } } }>;
    },
  });

  if (loading) return <Layout><div className="mx-auto max-w-5xl px-4 py-24 text-center text-muted-foreground">Loading...</div></Layout>;

  if (!user)
    return (
      <Layout>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center">
          <Heart className="mx-auto h-14 w-14 text-primary" />
          <h1 className="mt-4 text-3xl font-black">Sign in to see your wishlist</h1>
          <p className="mt-2 text-muted-foreground">Save your favorite dishes and reorder in one tap.</p>
          <Link to="/login" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">Sign in</Link>
        </section>
      </Layout>
    );

  const items = data ?? [];

  const remove = async (foodId: string) => {
    await supabase.from("wishlists").delete().eq("user_id", user.id).eq("food_id", foodId);
    qc.invalidateQueries({ queryKey: ["wishlist", user.id] });
    toast("Removed");
  };

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black">Your wishlist</h1>
        <p className="mt-2 text-muted-foreground">{items.length} saved {items.length === 1 ? "dish" : "dishes"}</p>

        {items.length === 0 ? (
          <div className="glass-strong mt-10 rounded-3xl p-16 text-center">
            <Heart className="mx-auto h-14 w-14 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Nothing saved yet</h2>
            <p className="mt-2 text-muted-foreground">Tap the heart on any dish to save it.</p>
            <Link to="/restaurants" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">Explore</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((w) => {
              const f = w.foods;
              return (
                <div key={w.id} className="glass card-hover overflow-hidden rounded-3xl">
                  <img src={f.image_url} alt={f.name} className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5">
                    <div className="text-xs text-muted-foreground">{f.restaurants?.name}</div>
                    <h3 className="text-base font-bold">{f.name}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-black">${Number(f.price).toFixed(2)}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            add({ food_id: f.id, name: f.name, price: Number(f.price), image_url: f.image_url, restaurant_id: f.restaurant_id, restaurant_name: f.restaurants?.name ?? "" });
                            toast.success("Added to cart");
                          }}
                          className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground btn-glow"
                          aria-label="Add to cart"
                        >
                          <ShoppingBag className="h-4 w-4" />
                        </button>
                        <button onClick={() => remove(f.id)} className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:text-destructive" aria-label="Remove">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </Layout>
  );
}

import { Heart, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import type { Food, Restaurant } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

export function FoodCard({
  food,
  restaurant,
}: {
  food: Food;
  restaurant: Pick<Restaurant, "id" | "name">;
}) {
  const { add } = useCart();
  const { user } = useAuth();
  const [fav, setFav] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("wishlists")
      .select("id")
      .eq("user_id", user.id)
      .eq("food_id", food.id)
      .maybeSingle()
      .then(({ data }) => setFav(!!data));
  }, [user, food.id]);

  const toggleFav = async () => {
    if (!user) {
      toast.error("Sign in to save favorites");
      return;
    }
    if (fav) {
      await supabase.from("wishlists").delete().eq("user_id", user.id).eq("food_id", food.id);
      setFav(false);
      toast("Removed from wishlist");
    } else {
      await supabase.from("wishlists").insert({ user_id: user.id, food_id: food.id });
      setFav(true);
      toast.success("Added to wishlist");
    }
  };

  return (
    <div className="glass card-hover group overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={food.image_url}
          alt={food.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
        {food.is_best_seller && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
            Best Seller
          </span>
        )}
        <button
          onClick={toggleFav}
          aria-label="Wishlist"
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${
            fav ? "bg-primary text-primary-foreground" : "bg-black/40 text-white hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
        </button>
        <span className={`absolute bottom-3 left-3 inline-flex h-5 w-5 items-center justify-center rounded border ${food.is_veg ? "border-emerald-400" : "border-red-400"}`}>
          <span className={`h-2.5 w-2.5 rounded-full ${food.is_veg ? "bg-emerald-400" : "bg-red-400"}`} />
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="truncate text-base font-bold">{food.name}</h3>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
            <Star className="h-3 w-3 fill-current" /> {food.rating}
          </div>
        </div>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{food.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-black">${food.price.toFixed(2)}</span>
          <button
            onClick={() => {
              add({
                food_id: food.id,
                name: food.name,
                price: Number(food.price),
                image_url: food.image_url,
                restaurant_id: restaurant.id,
                restaurant_name: restaurant.name,
              });
              toast.success(`${food.name} added to cart`);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground btn-glow"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

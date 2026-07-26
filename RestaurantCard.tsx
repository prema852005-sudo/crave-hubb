import { Link } from "@tanstack/react-router";
import { Clock, Star } from "lucide-react";
import type { Restaurant } from "@/lib/types";

export function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <Link
      to="/menu/$restaurantId"
      params={{ restaurantId: r.id }}
      className="glass card-hover group block overflow-hidden rounded-3xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={r.cover_url}
          alt={r.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {r.cuisine} · {r.price_range}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <h3 className="text-lg font-black text-white">{r.name}</h3>
            <p className="text-xs text-white/70">{r.address}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-bold text-white">
            <Star className="h-3 w-3 fill-current" /> {r.rating}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> {r.delivery_time}
        </div>
        <span className="text-xs font-semibold text-primary">View menu →</span>
      </div>
    </Link>
  );
}

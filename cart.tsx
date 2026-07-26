import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — CraveHub" },
      { name: "description", content: "Review the items in your CraveHub cart and continue to checkout." },
      { property: "og:title", content: "Your cart — CraveHub" },
      { property: "og:description", content: "Review your cart." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { items, update, remove, subtotal, ready } = useCart();
  const deliveryFee = items.length ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  if (!ready) return <Layout><div className="mx-auto max-w-5xl px-4 py-24 text-center text-muted-foreground">Loading...</div></Layout>;

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black">Your cart</h1>
        <p className="mt-2 text-muted-foreground">{items.length} {items.length === 1 ? "item" : "items"}</p>

        {items.length === 0 ? (
          <div className="glass-strong mt-10 rounded-3xl p-16 text-center">
            <ShoppingBag className="mx-auto h-14 w-14 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-2 text-muted-foreground">Time to fix that.</p>
            <Link to="/restaurants" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">
              Browse restaurants
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((it) => (
                <div key={it.food_id} className="glass flex items-center gap-4 rounded-2xl p-4">
                  <img src={it.image_url} alt={it.name} className="h-20 w-20 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold">{it.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{it.restaurant_name}</div>
                    <div className="mt-1 font-black text-primary">${it.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-border/60 bg-secondary/60 p-1">
                    <button onClick={() => update(it.food_id, it.quantity - 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-primary/20"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-6 text-center text-sm font-bold">{it.quantity}</span>
                    <button onClick={() => update(it.food_id, it.quantity + 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-primary/20"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <button onClick={() => remove(it.food_id)} className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-destructive/20 hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <aside className="glass-strong sticky top-24 h-fit rounded-3xl p-6">
              <h3 className="text-lg font-bold">Order summary</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Taxes</span><span>${tax.toFixed(2)}</span></div>
                <div className="my-3 border-t border-border/60" />
                <div className="flex justify-between text-lg font-black"><span>Total</span><span className="gradient-text">${total.toFixed(2)}</span></div>
              </div>
              <Link to="/checkout" className="mt-6 flex w-full items-center justify-center rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground btn-glow">
                Proceed to checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
}

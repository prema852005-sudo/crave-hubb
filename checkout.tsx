import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, User } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — CraveHub" },
      { name: "description", content: "Confirm your delivery details and continue to payment." },
      { property: "og:title", content: "Checkout — CraveHub" },
      { property: "og:description", content: "Confirm delivery details." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", notes: "" });
  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const proceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Your cart is empty");
    sessionStorage.setItem("cravehub_checkout", JSON.stringify(form));
    nav({ to: "/payment" });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black">Checkout</h1>
        <p className="mt-2 text-muted-foreground">Where should we deliver your order?</p>

        <form onSubmit={proceed} className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="glass-strong space-y-4 rounded-3xl p-6 sm:p-8">
            <h2 className="text-lg font-bold">Delivery details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field icon={<User className="h-4 w-4" />} label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <Field icon={<Phone className="h-4 w-4" />} label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
            </div>
            <Field icon={<MapPin className="h-4 w-4" />} label="Street address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />
            <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Delivery notes (optional)</span>
              <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-2xl border border-border/60 bg-secondary/40 p-4 text-sm outline-none focus:border-primary" placeholder="Leave at the door, apt 4B..." />
            </label>
          </div>

          <aside className="glass-strong h-fit rounded-3xl p-6">
            <h3 className="text-lg font-bold">Order summary</h3>
            <div className="mt-4 space-y-3 text-sm">
              {items.map((it) => (
                <div key={it.food_id} className="flex justify-between">
                  <span className="truncate text-muted-foreground">{it.quantity} × {it.name}</span>
                  <span className="font-medium">${(it.price * it.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="my-3 border-t border-border/60" />
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Taxes</span><span>${tax.toFixed(2)}</span></div>
              <div className="my-3 border-t border-border/60" />
              <div className="flex justify-between text-lg font-black"><span>Total</span><span className="gradient-text">${total.toFixed(2)}</span></div>
            </div>
            <button type="submit" className="mt-6 w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground btn-glow">
              Continue to payment
            </button>
            <Link to="/cart" className="mt-3 block text-center text-xs text-muted-foreground hover:text-primary">← Back to cart</Link>
          </aside>
        </form>
      </section>
    </Layout>
  );
}

function Field({ icon, label, value, onChange, required }: { icon?: React.ReactNode; label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3">
        {icon}
        <input required={required} value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 bg-transparent outline-none" />
      </div>
    </label>
  );
}

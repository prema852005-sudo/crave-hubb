import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Banknote, CreditCard, Smartphone, ShieldCheck, Loader2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "Payment — CraveHub" },
      { name: "description", content: "Pay securely with UPI, card, or cash on delivery." },
      { property: "og:title", content: "Payment — CraveHub" },
      { property: "og:description", content: "Choose your payment method." },
    ],
  }),
  component: Payment,
});

type Method = "upi" | "card" | "cod";

function Payment() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const [method, setMethod] = useState<Method>("card");
  const [loading, setLoading] = useState(false);

  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const placeOrder = async () => {
    if (!user) {
      toast.error("Please sign in to place your order");
      nav({ to: "/login" });
      return;
    }
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    const details = JSON.parse(sessionStorage.getItem("cravehub_checkout") || "{}");
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        items: items,
        subtotal,
        delivery_fee: deliveryFee,
        total,
        status: "preparing",
        address: `${details.address ?? ""}, ${details.city ?? ""}`,
        phone: details.phone ?? "",
        payment_method: method,
        restaurant_name: items[0]?.restaurant_name ?? null,
      })
      .select("id")
      .single();
    setLoading(false);
    if (error) return toast.error(error.message);
    clear();
    sessionStorage.removeItem("cravehub_checkout");
    toast.success("Order placed! 🎉");
    nav({ to: "/tracking", search: { id: data.id } });
  };

  const options: { id: Method; icon: React.ReactNode; title: string; desc: string }[] = [
    { id: "upi", icon: <Smartphone className="h-5 w-5" />, title: "UPI", desc: "Pay instantly with any UPI app" },
    { id: "card", icon: <CreditCard className="h-5 w-5" />, title: "Card", desc: "Credit or debit card" },
    { id: "cod", icon: <Banknote className="h-5 w-5" />, title: "Cash on Delivery", desc: "Pay when your food arrives" },
  ];

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black">Payment</h1>
        <p className="mt-2 text-muted-foreground">Choose how you'd like to pay.</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {options.map((o) => (
              <button
                key={o.id}
                onClick={() => setMethod(o.id)}
                className={`flex w-full items-center gap-4 rounded-2xl p-5 text-left transition ${
                  method === o.id ? "glass-strong border-2 border-primary" : "glass border-2 border-transparent"
                }`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl ${method === o.id ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>
                  {o.icon}
                </div>
                <div className="flex-1">
                  <div className="font-bold">{o.title}</div>
                  <div className="text-xs text-muted-foreground">{o.desc}</div>
                </div>
                <div className={`h-4 w-4 rounded-full border-2 ${method === o.id ? "border-primary bg-primary" : "border-border"}`} />
              </button>
            ))}

            {method === "card" && (
              <div className="glass-strong space-y-4 rounded-2xl p-6">
                <Input label="Card number" placeholder="4242 4242 4242 4242" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Expiry" placeholder="MM/YY" />
                  <Input label="CVC" placeholder="123" />
                </div>
                <Input label="Name on card" placeholder="Alex Chen" />
              </div>
            )}
            {method === "upi" && (
              <div className="glass-strong rounded-2xl p-6">
                <Input label="UPI ID" placeholder="yourname@upi" />
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Payments are encrypted end-to-end. Demo mode.
            </div>
          </div>

          <aside className="glass-strong h-fit rounded-3xl p-6">
            <h3 className="text-lg font-bold">Total to pay</h3>
            <div className="mt-3 gradient-text text-4xl font-black">${total.toFixed(2)}</div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Items</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Taxes</span><span>${tax.toFixed(2)}</span></div>
            </div>
            <button onClick={placeOrder} disabled={loading} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground btn-glow disabled:opacity-60">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Placing..." : `Pay ${method === "cod" ? "on delivery" : `$${total.toFixed(2)}`}`}
            </button>
          </aside>
        </div>
      </section>
    </Layout>
  );
}

function Input({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input placeholder={placeholder} className="w-full rounded-xl border border-border/60 bg-secondary/40 px-4 py-3 text-sm outline-none focus:border-primary" />
    </label>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — CraveHub" },
      { name: "description", content: "Frequently asked questions about ordering, delivery, and payments on CraveHub." },
      { property: "og:title", content: "FAQ — CraveHub" },
      { property: "og:description", content: "Answers to common questions." },
    ],
  }),
  component: Faq,
});

const faqs = [
  { q: "How fast is CraveHub delivery?", a: "Most orders arrive in 25–35 minutes. Delivery time is estimated per restaurant based on prep and distance." },
  { q: "What payment methods do you accept?", a: "UPI, credit and debit cards, and cash on delivery — all secured end-to-end." },
  { q: "Can I track my order live?", a: "Yes — every order includes a real-time tracker from kitchen to your door." },
  { q: "How do I save my favorite dishes?", a: "Tap the heart icon on any dish. Everything you save appears in your Wishlist for quick reordering." },
  { q: "Are there any hidden fees?", a: "Never. You'll see delivery and taxes clearly on the checkout screen before you pay." },
  { q: "How do I contact support?", a: "Head to our Contact page — we typically reply within a few hours during business days." },
  { q: "Do restaurants set their own prices?", a: "Yes. Restaurants set menus and pricing directly — we don't mark them up." },
  { q: "Can I cancel an order?", a: "Cancellations are free until the kitchen accepts the order. After that, please contact support." },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Layout>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-black sm:text-6xl">FAQ</h1>
        <p className="mt-4 text-lg text-muted-foreground">Answers to what people ask us most.</p>

        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <button
              key={f.q}
              onClick={() => setOpen(open === i ? null : i)}
              className={`glass w-full rounded-2xl p-5 text-left transition ${open === i ? "border-primary/50" : ""}`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">{f.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${open === i ? "rotate-180" : ""}`} />
              </div>
              {open === i && <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>}
            </button>
          ))}
        </div>
      </section>
    </Layout>
  );
}

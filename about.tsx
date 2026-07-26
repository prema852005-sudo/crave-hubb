import { createFileRoute } from "@tanstack/react-router";
import { Flame, Heart, Sparkles, Truck } from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — CraveHub" },
      { name: "description", content: "CraveHub is on a mission to connect hungry humans with the world's best kitchens." },
      { property: "og:title", content: "About us — CraveHub" },
      { property: "og:description", content: "Our story, our mission, our people." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <span className="rounded-full bg-primary/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">Our story</span>
        <h1 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">
          Great food should be <span className="gradient-text">easy</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          CraveHub was born from a simple frustration — food ordering apps were slow, generic, and forgettable. We rebuilt the experience from scratch: beautifully designed, blazing fast, and obsessed with the craft of food.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80" alt="Kitchen" className="h-80 w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: Flame, label: "Curated kitchens", value: "60+" },
            { icon: Heart, label: "Happy customers", value: "40K+" },
            { icon: Truck, label: "Avg. delivery", value: "28 min" },
            { icon: Sparkles, label: "Rating", value: "4.9★" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-3xl p-6 text-center">
              <s.icon className="mx-auto h-8 w-8 text-primary" />
              <div className="mt-3 text-3xl font-black">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-black">Our mission</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              To make every meal a small celebration. We partner with the best local chefs, sweat every design detail, and put craft over quantity — always.
            </p>
          </div>
          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-black">Our promise</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Fair pay for restaurants and delivery partners, honest pricing for customers, and delight in every interaction — from tap to bite.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

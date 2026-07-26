import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — CraveHub" },
      { name: "description", content: "Get in touch with the CraveHub team." },
      { property: "og:title", content: "Contact — CraveHub" },
      { property: "og:description", content: "Reach out to CraveHub." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-black sm:text-6xl">Say hello 👋</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Feedback, partnerships, or a restaurant recommendation? We'd love to hear from you.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[380px_1fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "hello@cravehub.io" },
              { icon: Phone, label: "Phone", value: "+1 (415) 555-0148" },
              { icon: MapPin, label: "HQ", value: "221 Ashland Ave, Downtown" },
            ].map((c) => (
              <div key={c.label} className="glass flex items-center gap-4 rounded-2xl p-5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary"><c.icon className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs text-muted-foreground">{c.label}</div>
                  <div className="font-semibold">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Thanks — we'll be in touch!"); setForm({ name: "", email: "", message: "" }); }}
            className="glass-strong space-y-4 rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            </div>
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</span>
              <textarea rows={6} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-2xl border border-border/60 bg-secondary/40 p-4 text-sm outline-none focus:border-primary" />
            </label>
            <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground btn-glow">
              Send message <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input required type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-border/60 bg-secondary/40 px-4 py-3 text-sm outline-none focus:border-primary" />
    </label>
  );
}

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { getMatch } from "@/data/fixtures";
import { useAuth } from "@/hooks/useAuth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Flag } from "@/components/Flag";

const WHATSAPP_SUPPORT_NUMBER = "15412304083";
const getWhatsAppLink = (message: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_SUPPORT_NUMBER}&text=${encodeURIComponent(message)}`;

const WHATSAPP_SUPPORT_LINK = getWhatsAppLink("Hello, I need help with my Kickoff26 ticket order.");

type PaymentMethod = "apple_pay" | "chime" | "bitcoin" | "cashapp" | "zelle" | "whatsapp";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; sub: string; icon: string }[] = [
  { id: "apple_pay", label: "Apple Pay", sub: "Confirm with Face ID via WhatsApp", icon: "" },
  { id: "chime", label: "Chime", sub: "Send via Chime — confirmed on WhatsApp", icon: "💸" },
  { id: "bitcoin", label: "Bitcoin", sub: "Pay with BTC — wallet shared on WhatsApp", icon: "₿" },
  { id: "cashapp", label: "Cash App", sub: "Send via $cashtag — confirmed on WhatsApp", icon: "💵" },
  { id: "zelle", label: "Zelle", sub: "Bank-to-bank transfer via WhatsApp", icon: "🏦" },
  { id: "whatsapp", label: "WhatsApp Checkout", sub: "Talk to an agent and pay your way", icon: "💬" },
];

type CheckoutSearch = {
  matchId: string;
  categoryId: string;
  quantity: number;
};

export const Route = createFileRoute("/checkout")({
  validateSearch: (s: Record<string, unknown>): CheckoutSearch => ({
    matchId: String(s.matchId ?? ""),
    categoryId: String(s.categoryId ?? ""),
    quantity: Math.max(1, Math.min(8, Number(s.quantity ?? 1))),
  }),
  head: () => ({
    meta: [
      { title: "Checkout — Kickoff26" },
      { name: "description", content: "Complete your World Cup 2026 ticket purchase securely." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { matchId, categoryId, quantity } = Route.useSearch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const match = getMatch(matchId);
  const cat = match?.categories.find((c: { id: string }) => c.id === categoryId);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("apple_pay");

  if (!match || !cat) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center text-center">
          <div>
            <h1 className="font-display text-5xl text-primary mb-4">INVALID ORDER</h1>
            <Link to="/" className="text-primary underline">Browse fixtures</Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const subtotal = cat.price * quantity;
  const fees = Math.round(subtotal * 0.15);
  const total = subtotal + fees;
  const selected = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)!;

  const sendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!fullName || !email || !phone || !country) {
      setError("Please fill in all contact details before continuing.");
      return;
    }

    setSubmitting(true);
    try {
      const whatsappMessage = [
        `Hello, I want to reserve match tickets via ${selected.label}.`,
        "",
        `Match: ${match.homeTeam} vs ${match.awayTeam}`,
        `Category: ${cat.name.split("—")[0].trim()}`,
        `Quantity: ${quantity}`,
        `Subtotal: $${subtotal}`,
        `Service fees: $${fees}`,
        `Total: $${total}`,
        "",
        `Payment method: ${selected.label}`,
        "",
        `Full name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Country: ${country}`,
      ].join("\n");

      window.location.assign(getWhatsAppLink(whatsappMessage));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to open WhatsApp");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-7xl px-4 py-12 w-full">
        <button onClick={() => navigate({ to: "/match/$matchId", params: { matchId } })} className="text-sm text-muted-foreground hover:text-primary mb-4">
          ← Back to match
        </button>
        <h1 className="font-display text-5xl mb-8">CHECK<span className="text-primary">OUT</span></h1>

        {!user && (
          <div className="mb-6 rounded-md bg-primary/10 border border-primary/20 p-4 text-sm text-foreground">
            You can continue straight to payment without signing in. Sign in later to track your orders.
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-md bg-destructive/10 border border-destructive/30 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={sendToWhatsApp} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-2xl mb-4">CONTACT</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name" name="name" required value={fullName} onChange={setFullName} />
                <Field label="Email" name="email" type="email" required value={email} onChange={setEmail} />
                <Field label="Phone" name="phone" type="tel" required value={phone} onChange={setPhone} />
                <Field label="Country" name="country" required value={country} onChange={setCountry} />
              </div>
            </section>

            <section className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-2xl mb-4">PAYMENT METHOD</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Choose how you'd like to pay. We'll route you to WhatsApp where our agent confirms your reservation and finalizes the payment securely.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PAYMENT_OPTIONS.map((opt) => {
                  const active = opt.id === paymentMethod;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`text-left rounded-lg border-2 p-4 transition-all ${
                        active
                          ? "border-primary bg-primary/10 shadow-md"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-display text-xl">
                        <span className="text-2xl leading-none">{opt.icon}</span>
                        <span>{opt.label}</span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">{opt.sub}</p>
                      {active && (
                        <span className="mt-2 inline-block rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                          Selected
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                <span className="rounded-md border border-border bg-background px-2 py-1"> Pay</span>
                <span className="rounded-md border border-border bg-background px-2 py-1">Chime</span>
                <span className="rounded-md border border-border bg-background px-2 py-1">WhatsApp Pay</span>
                <span className="rounded-md border border-border bg-background px-2 py-1">Bank transfer</span>
                <span className="rounded-md border border-border bg-background px-2 py-1">Card on request</span>
              </div>
            </section>

            <section className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-2xl mb-4">SUPPORT</h2>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Need help before paying or after booking?</p>
                  <p className="text-sm text-foreground font-medium mt-1">WhatsApp: +1 (541) 230-4083</p>
                </div>
                <a
                  href={WHATSAPP_SUPPORT_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-3 text-sm font-bold text-accent-foreground transition-colors hover:opacity-90"
                >
                  Contact on WhatsApp
                </a>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 self-start rounded-lg border border-border bg-card p-6 h-fit">
            <h2 className="font-display text-2xl mb-4">YOUR ORDER</h2>
            <div className="border border-border rounded-md p-4 mb-4">
              <div className="flex items-center gap-3">
                <Flag code={match.homeCode} name={match.homeTeam} size={32} />
                <span className="text-primary font-display text-base">VS</span>
                <Flag code={match.awayCode} name={match.awayTeam} size={32} />
              </div>
              <div className="font-display text-lg mt-2">{match.homeTeam} vs {match.awayTeam}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {new Date(match.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {match.venue}
              </div>
            </div>

            <div className="text-sm space-y-2">
              <div className="flex justify-between"><span className="text-muted-foreground">{cat.name.split("—")[0]}× {quantity}</span><span>${subtotal}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Service fees</span><span>${fees}</span></div>
              <div className="flex justify-between font-display text-2xl text-primary border-t border-border pt-3 mt-3">
                <span>TOTAL</span><span>${total}</span>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
              Paying with <span className="font-bold text-foreground">{selected.label}</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-4 w-full rounded-md bg-primary py-3 font-display text-xl text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {submitting ? "OPENING WHATSAPP..." : `PAY WITH ${selected.label.toUpperCase()}`}
            </button>
            <p className="text-xs text-center text-muted-foreground mt-3">You'll continue the payment on WhatsApp.</p>
            <a
              href={WHATSAPP_SUPPORT_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center rounded-md border border-border px-4 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary"
            >
              💬 WhatsApp support
            </a>
          </aside>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />
    </label>
  );
}

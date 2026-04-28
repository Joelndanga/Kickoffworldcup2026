import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { getMatch } from "@/data/fixtures";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Flag } from "@/components/Flag";

export const Route = createFileRoute("/match/$matchId")({
  loader: ({ params }) => {
    const match = getMatch(params.matchId);
    if (!match) throw notFound();
    return { match };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.match.homeTeam} vs ${loaderData.match.awayTeam} — Tickets` },
          { name: "description", content: `Buy tickets for ${loaderData.match.homeTeam} vs ${loaderData.match.awayTeam} at ${loaderData.match.venue}.` },
          { property: "og:title", content: `${loaderData.match.homeTeam} vs ${loaderData.match.awayTeam} — World Cup 2026` },
          { property: "og:description", content: `${loaderData.match.stage} · ${loaderData.match.venue}, ${loaderData.match.city}` },
        ]
      : [],
  }),
  component: MatchPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-6xl text-primary mb-4">MATCH NOT FOUND</h1>
        <Link to="/" className="text-primary underline">Back to fixtures</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <p className="text-destructive mb-4">{error.message}</p>
        <Link to="/" className="text-primary underline">Go home</Link>
      </div>
    </div>
  ),
});

function MatchPage() {
  const { match } = Route.useLoaderData();
  const navigate = useNavigate();
  const [selectedCat, setSelectedCat] = useState(match.categories[1].id);
  const [quantity, setQuantity] = useState(2);

  const cat = match.categories.find((c: { id: string; price: number; name: string; description: string; available: number }) => c.id === selectedCat)!;
  const subtotal = cat.price * quantity;
  const fees = Math.round(subtotal * 0.15);
  const total = subtotal + fees;

  const date = new Date(match.date).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  const goCheckout = () => {
    navigate({
      to: "/checkout",
      search: { matchId: match.id, categoryId: cat.id, quantity },
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* MATCH HERO */}
      <section className="relative border-b border-border overflow-hidden">
        <div className="absolute inset-0 pitch-stripes opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 py-12">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Back to fixtures</Link>
          <div className="mt-4 inline-block rounded-full bg-primary/20 border border-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            {match.stage} · {match.group}
          </div>
          <div className="mt-6 grid md:grid-cols-3 items-center gap-6">
            <div className="text-center md:text-right">
              <div className="mb-3 flex justify-center md:justify-end">
                <Flag code={match.homeCode} name={match.homeTeam} size={88} />
              </div>
              <div className="font-display text-4xl">{match.homeTeam}</div>
            </div>
            <div className="text-center">
              <div className="font-display text-6xl text-primary">VS</div>
              <div className="mt-3 text-sm text-muted-foreground">{date}</div>
              <div className="font-bold">{match.time} local</div>
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start">
                <Flag code={match.awayCode} name={match.awayTeam} size={88} />
              </div>
              <div className="font-display text-4xl">{match.awayTeam}</div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <span>📍 {match.venue}</span>
            <span>🏙 {match.city}, {match.country}</span>
          </div>
        </div>
      </section>

      {/* TICKETS */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl mb-6">SELECT YOUR <span className="text-primary">SEATS</span></h2>
            <div className="space-y-3">
              {match.categories.map((c: { id: string; name: string; description: string; price: number; available: number }) => {
                const selected = c.id === selectedCat;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCat(c.id)}
                    className={`w-full text-left rounded-lg border-2 p-5 transition-all ${
                      selected ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="font-display text-xl">{c.name}</div>
                        <div className="text-sm text-muted-foreground mt-1">{c.description}</div>
                        <div className="text-xs text-accent mt-2 font-bold uppercase tracking-widest">
                          {c.available} tickets left
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-display text-3xl text-primary">${c.price}</div>
                        <div className="text-xs text-muted-foreground">per ticket</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SUMMARY */}
          <aside className="lg:sticky lg:top-24 self-start rounded-lg border border-border bg-card p-6">
            <h3 className="font-display text-2xl mb-4">ORDER SUMMARY</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Quantity</label>
                <div className="mt-2 flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 rounded-md border border-border bg-background hover:border-primary text-xl">−</button>
                  <div className="flex-1 text-center font-display text-2xl">{quantity}</div>
                  <button onClick={() => setQuantity(Math.min(8, quantity + 1))} className="h-10 w-10 rounded-md border border-border bg-background hover:border-primary text-xl">+</button>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Max 8 per order</div>
              </div>

              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">{cat.name.split("—")[0]}× {quantity}</span><span>${subtotal}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Service fees</span><span>${fees}</span></div>
                <div className="flex justify-between font-display text-2xl text-primary border-t border-border pt-3 mt-3">
                  <span>TOTAL</span><span>${total}</span>
                </div>
              </div>

              <button
                onClick={goCheckout}
                className="w-full rounded-md bg-primary py-3 font-display text-xl text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                CHECKOUT →
              </button>
              <p className="text-xs text-center text-muted-foreground">100% guaranteed · Instant mobile delivery</p>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

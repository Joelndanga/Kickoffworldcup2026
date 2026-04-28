import { createFileRoute, Link } from "@tanstack/react-router";
import { matches, worldCupGroups } from "@/data/fixtures";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MatchCard } from "@/components/MatchCard";
import { Flag } from "@/components/Flag";
import worldcupHero from "@/assets/worldcup-hero.jpg";
import footballAction from "@/assets/football-action.jpg";
import trophyBanner from "@/assets/trophy-banner.jpg";

const WHATSAPP_SUPPORT_NUMBER = "15412304083";
const WHATSAPP_SUPPORT_LINK = `https://api.whatsapp.com/send?phone=${WHATSAPP_SUPPORT_NUMBER}&text=${encodeURIComponent("Hello, I need help with Kickoff26 tickets.")}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kickoff26 — 2026 World Cup Tickets" },
      { name: "description", content: "Verified tickets for every match of the 2026 FIFA World Cup in USA, Canada & Mexico. Group play, knockouts, and the Final." },
      { property: "og:title", content: "Kickoff26 — 2026 World Cup Tickets" },
      { property: "og:description", content: "48 teams. 12 groups. One champion. Get your seats." },
    ],
  }),
  component: HomePage,
});

const hostCountries = [
  { name: "USA", code: "us" },
  { name: "Canada", code: "ca" },
  { name: "Mexico", code: "mx" },
];

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO — Ticketmaster-style full-bleed */}
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={worldcupHero}
          alt="Soccer player kicking the ball at a packed stadium"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28 lg:py-32">
          <nav className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
            Home / Sports / Soccer
          </nav>
          <h1 className="max-w-4xl font-display text-5xl leading-[0.95] md:text-7xl lg:text-8xl">
            2026 SOCCER<br />
            <span className="text-primary">TICKETS</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-foreground/85 md:text-lg">
            48 nations. 104 matches. The FIFA World Cup comes to USA, Canada & Mexico. Verified tickets <strong>from $599</strong> — instant delivery, 100% guaranteed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#fixtures"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors"
            >
              Get World Cup Tickets
            </a>
            <a
              href={WHATSAPP_SUPPORT_LINK}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-background/90 px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors"
            >
              💬 WhatsApp Support
            </a>
          </div>

          {/* Host nation pills with real flags */}
          <div className="mt-10 flex flex-wrap gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground self-center mr-2">Hosted by</span>
            {hostCountries.map((c) => (
              <div key={c.code} className="flex items-center gap-2 rounded-full border border-border bg-background/95 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur-sm">
                <Flag code={c.code} name={c.name} size={22} />
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IN-PAGE NAV — Ticketmaster style */}
      <nav className="border-b border-border bg-card sticky top-16 z-30">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4">
          <ul className="flex gap-7 whitespace-nowrap py-4 text-sm font-bold uppercase tracking-wide">
            <li><a href="#groups" className="hover:text-primary transition-colors">Group Play</a></li>
            <li><a href="#fixtures" className="hover:text-primary transition-colors">Featured Fixtures</a></li>
            <li><a href="#knockout" className="hover:text-primary transition-colors">Knockout Bracket</a></li>
            <li><a href="#about" className="hover:text-primary transition-colors">About the World Cup</a></li>
            <li><a href={WHATSAPP_SUPPORT_LINK} target="_blank" rel="noreferrer" className="text-primary hover:opacity-80">FAQs / Help</a></li>
          </ul>
        </div>
      </nav>

      {/* GROUPS — like Ticketmaster's group cards */}
      <section id="groups" className="py-16 md:py-24 bg-muted/40 border-b border-border">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10">
            <div className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Group Stage</div>
            <h2 className="font-display text-5xl md:text-7xl">WORLD CUP <span className="text-primary">GROUP PLAY</span></h2>
            <p className="mt-4 max-w-3xl text-base text-muted-foreground md:text-lg">
              48 teams. 12 groups. One champion. Find tickets to every stage of the 2026 World Cup in the USA, Canada & Mexico at the most trusted ticket marketplace for fans.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {worldCupGroups.map((g) => (
              <div key={g.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-90">Group</span>
                  <span className="font-display text-3xl leading-none">{g.letter}</span>
                </div>
                <ul className="divide-y divide-border">
                  {g.teams.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to="/team/$teamSlug"
                        params={{ teamSlug: t.slug }}
                        className="flex items-center justify-between px-4 py-3 text-sm hover:bg-primary/5 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Flag code={t.code} name={t.name} size={28} />
                          <span className="font-medium">{t.name}</span>
                        </span>
                        <span className="text-muted-foreground group-hover:text-primary">›</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="block bg-primary/10 px-4 py-3 text-center text-xs font-bold uppercase tracking-widest text-primary">
                  Tickets from $599
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIXTURES */}
      <section id="fixtures" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Featured matches</div>
              <h2 className="font-display text-5xl md:text-6xl">FEATURED <span className="text-primary">FIXTURES</span></h2>
            </div>
            <p className="text-muted-foreground max-w-md">Every nation. Every kickoff. Pick your match and lock in your seat before they're gone.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.filter((m) => m.stage === "Group Stage").slice(0, 9).map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            Showing 9 of 72 group-stage matches. Click any country in <a href="#groups" className="text-primary font-bold">Group Play</a> above to see every match that team will play.
          </div>
        </div>
      </section>

      {/* TROPHY BANNER */}
      <section id="knockout" className="relative overflow-hidden border-y border-border">
        <img
          src={trophyBanner}
          alt="World Cup trophy on a football pitch under stadium lights"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          width={1920}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Road to the Final</div>
            <h2 className="font-display text-5xl md:text-7xl">THE <span className="text-primary">KNOCKOUT</span><br />BRACKET</h2>
            <p className="mt-5 text-base text-foreground/85 md:text-lg">
              Round of 32, Round of 16, Quarterfinals, Semifinals, the Third-Place Playoff and the Final at MetLife Stadium, New Jersey on July 19, 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#fixtures" className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors">
                Browse all matches
              </a>
              <a href={WHATSAPP_SUPPORT_LINK} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-background/95 px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors">
                💬 Talk to support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE THE TOURNAMENT */}
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="relative overflow-hidden rounded-xl border border-border">
            <img
              src={footballAction}
              alt="Football players competing for the ball in mid-air"
              loading="lazy"
              width={1024}
              height={1024}
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>

          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Live the tournament</div>
            <h2 className="font-display text-5xl md:text-6xl">MORE ENERGY. <span className="text-primary">LESS EMPTY SPACE.</span></h2>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              Bigger visuals, real country flags for every nation, and a faster path from browse to checkout. Pay your way — Apple Pay, Chime, card, or message us on WhatsApp.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Verified Tickets", body: "Every seat sourced through trusted partners and 100% guaranteed." },
                { title: "Instant Delivery", body: "Mobile tickets delivered to your inbox within minutes of booking." },
                { title: "Pay Your Way", body: "Apple Pay, Chime, or WhatsApp checkout — all securely supported." },
                { title: "24/7 Support", body: "Reach a real human on WhatsApp before, during, or after booking." },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-border bg-card p-4">
                  <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section id="about" className="py-16 md:py-24 bg-muted/40 border-t border-border">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <h2 className="font-display text-5xl md:text-6xl">THE HOME FOR <span className="text-primary">SOCCER FANS</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "100% Guaranteed", d: "Every ticket verified. Full refund if your match is cancelled." },
              { t: "Instant Mobile Delivery", d: "Tickets land in your inbox within minutes of confirmation." },
              { t: "Secure Checkout", d: "Apple Pay, Chime, and WhatsApp-assisted payments — all protected." },
            ].map((f) => (
              <div key={f.t} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-2xl mb-4">✓</div>
                <h3 className="font-display text-2xl mb-2">{f.t}</h3>
                <p className="text-muted-foreground text-sm">{f.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center">
            <Link to="/auth" className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors">
              Create an account
            </Link>
            <a href={WHATSAPP_SUPPORT_LINK} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-card px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors">
              💬 WhatsApp +1 (541) 230-4083
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

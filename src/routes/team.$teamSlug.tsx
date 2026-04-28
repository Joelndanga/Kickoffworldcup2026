import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findTeamBySlug, getTeamMatches } from "@/data/fixtures";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MatchCard } from "@/components/MatchCard";
import { Flag } from "@/components/Flag";

export const Route = createFileRoute("/team/$teamSlug")({
  loader: ({ params }) => {
    const found = findTeamBySlug(params.teamSlug);
    if (!found) throw notFound();
    const teamMatches = getTeamMatches(params.teamSlug);
    return { team: found.team, group: found.group, teamMatches };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.team.name} — Group ${loaderData.group.letter} Tickets · Kickoff26` },
          { name: "description", content: `All ${loaderData.team.name} group-stage matches at the 2026 World Cup. Tickets from $599. Group ${loaderData.group.letter}.` },
          { property: "og:title", content: `${loaderData.team.name} at the 2026 World Cup` },
          { property: "og:description", content: `Follow ${loaderData.team.name} through Group ${loaderData.group.letter} on the road to the Round of 32.` },
        ]
      : [],
  }),
  component: TeamPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="flex-1 flex items-center justify-center p-8 text-center">
        <div>
          <h1 className="font-display text-5xl mb-3">Team not found</h1>
          <Link to="/" className="text-primary underline">Back to home</Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-center p-8">
      <div>
        <p className="text-destructive mb-4">{error.message}</p>
        <Link to="/" className="text-primary underline">Go home</Link>
      </div>
    </div>
  ),
});

function TeamPage() {
  const { team, group, teamMatches } = Route.useLoaderData();
  const opponents = group.teams.filter((t) => t.slug !== team.slug);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-card to-background">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <nav className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/" hash="groups" className="hover:text-primary">Group Play</Link> / Group {group.letter} / {team.name}
          </nav>
          <div className="flex flex-wrap items-center gap-6">
            <Flag code={team.code} name={team.name} size={120} />
            <div>
              <div className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                Group {group.letter} · 2026 FIFA World Cup
              </div>
              <h1 className="font-display text-5xl md:text-7xl leading-none">{team.name}</h1>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Follow {team.name}'s path through Group {group.letter}. Win the group or finish in the top 2 (or as a best third-placed team) to advance to the Round of 32.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GROUP TABLE */}
      <section className="py-12 border-b border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl md:text-4xl mb-6">GROUP {group.letter} <span className="text-primary">OPPONENTS</span></h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {opponents.map((o) => (
              <Link
                key={o.slug}
                to="/team/$teamSlug"
                params={{ teamSlug: o.slug }}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary hover:-translate-y-0.5 transition-all"
              >
                <Flag code={o.code} name={o.name} size={48} />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">vs</div>
                  <div className="font-display text-xl">{o.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MATCHES */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-end justify-between flex-wrap gap-3">
            <div>
              <div className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Road to the knockouts</div>
              <h2 className="font-display text-4xl md:text-5xl">{team.name.toUpperCase()} <span className="text-primary">FIXTURES</span></h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              Three group matches. Pick your seats — tickets from $599. Win the group to qualify for the Round of 32 → Round of 16 → Quarterfinals → Semifinals → Final.
            </p>
          </div>

          {teamMatches.length === 0 ? (
            <p className="text-muted-foreground">Fixtures will appear once the schedule is finalized.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {teamMatches.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          )}

          <div className="mt-10 rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-2xl mb-2">If {team.name} qualifies…</h3>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 text-sm">
              {[
                { s: "Round of 32", d: "Jun 28 – Jul 3" },
                { s: "Round of 16", d: "Jul 4 – Jul 7" },
                { s: "Quarterfinals", d: "Jul 9 – Jul 11" },
                { s: "Semifinals", d: "Jul 14 – Jul 15" },
                { s: "Final", d: "Jul 19 · MetLife" },
              ].map((k) => (
                <li key={k.s} className="rounded-lg border border-border bg-background p-4">
                  <div className="text-[10px] uppercase tracking-widest text-primary font-bold">{k.s}</div>
                  <div className="mt-1 text-sm font-medium">{k.d}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

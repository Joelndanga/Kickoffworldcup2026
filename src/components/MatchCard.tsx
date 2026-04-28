import { Link } from "@tanstack/react-router";
import type { Match } from "@/data/fixtures";
import { Flag } from "@/components/Flag";

export function MatchCard({ match }: { match: Match }) {
  const date = new Date(match.date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      to="/match/$matchId"
      params={{ matchId: match.id }}
      className="group block overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/15"
    >
      <div className="flex items-center justify-between bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground">
        <span>{match.group}</span>
        <span className="opacity-90">{date} · {match.time}</span>
      </div>

      <div className="relative border-b border-border bg-gradient-to-br from-secondary/60 via-card to-card p-5">
        <div className="absolute right-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground backdrop-blur-sm">
          {match.stage}
        </div>

        <div className="flex items-center justify-between gap-2 pt-6">
          <div className="flex-1 text-center">
            <div className="mb-3 flex justify-center">
              <Flag code={match.homeCode} name={match.homeTeam} size={56} />
            </div>
            <div className="font-display text-xl leading-none">{match.homeTeam}</div>
          </div>
          <div className="px-2 text-center">
            <div className="font-display text-2xl text-primary">VS</div>
            <div className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">{match.country}</div>
          </div>
          <div className="flex-1 text-center">
            <div className="mb-3 flex justify-center">
              <Flag code={match.awayCode} name={match.awayTeam} size={56} />
            </div>
            <div className="font-display text-xl leading-none">{match.awayTeam}</div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs uppercase tracking-widest text-muted-foreground">
          <div>
            <div className="text-[10px]">Venue</div>
            <div className="mt-1 text-sm normal-case tracking-normal text-foreground">{match.venue}</div>
          </div>
          <div>
            <div className="text-[10px]">City</div>
            <div className="mt-1 text-sm normal-case tracking-normal text-foreground">{match.city}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between bg-muted/60 px-5 py-3">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">From</span>
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl text-primary">${match.startingPrice}</span>
          <span className="text-xs font-bold text-foreground transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  );
}

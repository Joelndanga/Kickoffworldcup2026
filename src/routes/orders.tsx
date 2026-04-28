import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const WHATSAPP_SUPPORT_NUMBER = "15412304083";
const WHATSAPP_SUPPORT_LINK = `https://wa.me/${WHATSAPP_SUPPORT_NUMBER}?text=${encodeURIComponent("Hello, I need help with my Kickoff26 order.")}`;

export const Route = createFileRoute("/orders")({
  validateSearch: (search: Record<string, unknown>) => ({
    payment: typeof search.payment === "string" ? search.payment : undefined,
  }),
  head: () => ({
    meta: [
      { title: "My Orders — Kickoff26" },
      { name: "description", content: "View your World Cup 2026 ticket orders." },
    ],
  }),
  component: OrdersPage,
});

type Order = {
  id: string;
  match_id: string;
  category_name: string;
  home_team: string;
  away_team: string;
  venue: string;
  match_date: string;
  quantity: number;
  total: number;
  status: string;
  payment_status: string;
  created_at: string;
};

function OrdersPage() {
  const { payment } = Route.useSearch();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate({ to: "/auth" });
      return;
    }
    supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setOrders((data as Order[]) ?? []);
        setLoading(false);
      });
  }, [user, authLoading, navigate]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center">
          <div className="font-display text-2xl text-muted-foreground">Loading...</div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-7xl px-4 py-12 w-full">
        <h1 className="font-display text-5xl mb-8">MY <span className="text-primary">ORDERS</span></h1>

        {payment === "success" ? (
          <div className="mb-6 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm text-foreground">
            Payment received successfully. Your ticket order is now being prepared.
          </div>
        ) : null}

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎟️</div>
            <p className="text-muted-foreground mb-4">You haven't purchased any tickets yet.</p>
            <Link to="/" className="inline-block rounded-md bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary/90">
              Browse Fixtures
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-lg border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="font-display text-xl">{order.home_team} vs {order.away_team}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {new Date(order.match_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · {order.venue}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {order.quantity} × {order.category_name}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl text-primary">${order.total}</div>
                  <div className="text-xs uppercase tracking-widest text-accent font-bold mt-1">{order.status}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Payment: {order.payment_status}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 rounded-lg border border-border bg-card p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-foreground">Need booking support?</p>
            <p className="text-sm text-muted-foreground">WhatsApp: +1 (541) 230-4083</p>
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
      </main>
      <SiteFooter />
    </div>
  );
}

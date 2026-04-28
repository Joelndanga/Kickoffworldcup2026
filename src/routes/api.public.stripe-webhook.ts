import Stripe from "stripe";
import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

        if (!stripeSecretKey || !webhookSecret) {
          return new Response("Stripe is not configured", { status: 500 });
        }

        const signature = request.headers.get("stripe-signature");

        if (!signature) {
          return new Response("Missing signature", { status: 400 });
        }

        const body = await request.text();
        const stripe = new Stripe(stripeSecretKey);

        let event: Stripe.Event;

        try {
          event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
        } catch {
          return new Response("Invalid signature", { status: 401 });
        }

        if (event.type === "checkout.session.completed") {
          const session = event.data.object as Stripe.Checkout.Session;
          const paymentIntentId =
            typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;

          await supabaseAdmin
            .from("orders")
            .update({
              payment_status: "paid",
              status: "confirmed",
              stripe_payment_intent_id: paymentIntentId,
              paid_at: new Date().toISOString(),
            })
            .eq("stripe_checkout_session_id", session.id);
        }

        if (event.type === "checkout.session.expired") {
          const session = event.data.object as Stripe.Checkout.Session;

          await supabaseAdmin
            .from("orders")
            .update({
              payment_status: "cancelled",
              status: "cancelled",
            })
            .eq("stripe_checkout_session_id", session.id);
        }

        return new Response("ok", { status: 200 });
      },
    },
  },
});
import Stripe from "stripe";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getMatch } from "@/data/fixtures";
import type { Database } from "@/integrations/supabase/types";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const checkoutInputSchema = z.object({
  accessToken: z.string().min(1, "You must be signed in to continue."),
  matchId: z.string().min(1),
  categoryId: z.string().min(1),
  quantity: z.number().int().min(1).max(8),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(6).max(40),
  country: z.string().trim().min(2).max(80),
});

export const createStripeCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator(checkoutInputSchema)
  .handler(async ({ data }) => {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!supabaseUrl || !supabasePublishableKey) {
      throw new Error("Authentication is not configured correctly.");
    }

    if (!stripeSecretKey) {
      throw new Error("Payments are not connected yet. Add your Stripe secret key first.");
    }

    const authClient = createClient<Database>(supabaseUrl, supabasePublishableKey, {
      auth: {
        storage: undefined,
        persistSession: false,
        autoRefreshToken: false,
      },
      global: {
        headers: {
          Authorization: `Bearer ${data.accessToken}`,
        },
      },
    });

    const { data: claimsData, error: claimsError } = await authClient.auth.getClaims(data.accessToken);

    if (claimsError || !claimsData?.claims?.sub) {
      throw new Error("Your session expired. Please sign in again.");
    }

    const userId = claimsData.claims.sub;
    const match = getMatch(data.matchId);
    const category = match?.categories.find((item) => item.id === data.categoryId);

    if (!match || !category) {
      throw new Error("That match or ticket category is no longer available.");
    }

    const subtotal = category.price * data.quantity;
    const fees = Math.round(subtotal * 0.15);
    const total = subtotal + fees;

    const { data: order, error: insertError } = await supabaseAdmin
      .from("orders")
      .insert({
        user_id: userId,
        match_id: data.matchId,
        category_id: data.categoryId,
        category_name: category.name.split("—")[0].trim(),
        home_team: match.homeTeam,
        away_team: match.awayTeam,
        venue: match.venue,
        match_date: match.date,
        quantity: data.quantity,
        unit_price: category.price,
        subtotal,
        fees,
        total,
        status: "pending",
        payment_provider: "stripe",
        payment_status: "pending",
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
      })
      .select("id")
      .single();

    if (insertError || !order) {
      throw new Error("Could not create your order. Please try again.");
    }

    const request = getRequest();
    const origin = new URL(request.url).origin;
    const stripe = new Stripe(stripeSecretKey);

    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        success_url: `${origin}/orders?payment=success`,
        cancel_url: `${origin}/checkout?matchId=${encodeURIComponent(data.matchId)}&categoryId=${encodeURIComponent(data.categoryId)}&quantity=${encodeURIComponent(String(data.quantity))}&payment=cancelled`,
        customer_email: data.email,
        billing_address_collection: "auto",
        phone_number_collection: { enabled: true },
        client_reference_id: order.id,
        metadata: {
          orderId: order.id,
          userId,
          matchId: data.matchId,
          categoryId: data.categoryId,
        },
        line_items: [
          {
            quantity: data.quantity,
            price_data: {
              currency: "usd",
              unit_amount: category.price * 100,
              product_data: {
                name: `${match.homeTeam} vs ${match.awayTeam}`,
                description: `${category.name.split("—")[0].trim()} ticket • ${match.stage} • ${match.venue}`,
              },
            },
          },
          {
            quantity: 1,
            price_data: {
              currency: "usd",
              unit_amount: fees * 100,
              product_data: {
                name: "Service fee",
                description: "Booking and payment processing fee",
              },
            },
          },
        ],
      });

      if (!session.url) {
        throw new Error("Stripe did not return a checkout link.");
      }

      const { error: updateError } = await supabaseAdmin
        .from("orders")
        .update({ stripe_checkout_session_id: session.id })
        .eq("id", order.id);

      if (updateError) {
        throw new Error("Could not link the payment session to your order.");
      }

      return { url: session.url };
    } catch (error) {
      await supabaseAdmin.from("orders").delete().eq("id", order.id);

      if (error instanceof Error) {
        throw error;
      }

      throw new Error("Failed to start checkout. Please try again.");
    }
  });
ALTER TABLE public.orders
ADD COLUMN IF NOT EXISTS full_name text,
ADD COLUMN IF NOT EXISTS email text,
ADD COLUMN IF NOT EXISTS phone text,
ADD COLUMN IF NOT EXISTS country text,
ADD COLUMN IF NOT EXISTS payment_provider text NOT NULL DEFAULT 'stripe',
ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS stripe_checkout_session_id text,
ADD COLUMN IF NOT EXISTS stripe_payment_intent_id text,
ADD COLUMN IF NOT EXISTS paid_at timestamp with time zone;

CREATE UNIQUE INDEX IF NOT EXISTS orders_stripe_checkout_session_id_key
ON public.orders (stripe_checkout_session_id)
WHERE stripe_checkout_session_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS orders_user_created_at_idx
ON public.orders (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS orders_payment_status_idx
ON public.orders (payment_status);
"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe/client";
import { siteConfig } from "@/config/site";

export async function createCheckoutSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const headersList = await headers();
  const origin = headersList.get("origin") || siteConfig.url;

  const session = await getStripe().checkout.sessions.create({
    mode: "subscription",
    line_items: [
      {
        price: siteConfig.pricing.plan.stripePriceId,
        quantity: 1,
      },
    ],
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/#pricing`,
    customer_email: user.email!,
    metadata: {
      user_id: user.id,
    },
    subscription_data: {
      metadata: {
        user_id: user.id,
      },
    },
  });

  if (session.url) {
    redirect(session.url);
  }
}

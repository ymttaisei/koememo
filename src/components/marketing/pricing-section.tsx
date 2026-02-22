import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export function PricingSection() {
  const { pricing } = siteConfig;

  return (
    <section id="pricing" className="mx-auto max-w-5xl px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold">{pricing.title}</h2>
        <p className="mt-2 text-muted-foreground">{pricing.subtitle}</p>
      </div>
      <div className="mx-auto max-w-sm">
        <Card className="relative border-primary">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">{pricing.plan.name}</CardTitle>
            <CardDescription>
              <span className="text-4xl font-bold text-foreground">
                {pricing.plan.priceDisplay}
              </span>
              <span className="text-muted-foreground">
                /{pricing.plan.interval}
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {pricing.plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full" size="lg" asChild>
              <Link href="/signup">{siteConfig.cta.button}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

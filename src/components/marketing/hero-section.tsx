import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-24 text-center">
      {hero.badge && (
        <Badge variant="secondary" className="text-sm">
          {hero.badge}
        </Badge>
      )}
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {hero.title}
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        {hero.subtitle}
      </p>
      <div className="flex gap-3">
        <Button size="lg" asChild>
          <Link href="/signup">{hero.cta}</Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href="#features">{hero.ctaSecondary}</a>
        </Button>
      </div>
    </section>
  );
}

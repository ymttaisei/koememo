import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function CtaSection() {
  const { cta } = siteConfig;

  return (
    <section className="border-t bg-muted/50">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">{cta.title}</h2>
        <p className="text-lg text-muted-foreground">{cta.subtitle}</p>
        <Button size="lg" asChild>
          <Link href="/signup">{cta.button}</Link>
        </Button>
      </div>
    </section>
  );
}

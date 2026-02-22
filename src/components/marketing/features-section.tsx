import { Zap, Shield, Clock, Mic, Sparkles, FileText } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const iconMap = {
  Zap,
  Shield,
  Clock,
  Mic,
  Sparkles,
  FileText,
} as const;

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-4 py-20">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.features.map((feature) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap];
          return (
            <Card key={feature.title}>
              <CardHeader>
                {Icon && (
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="size-5 text-primary" />
                  </div>
                )}
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

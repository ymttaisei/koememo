import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSubscription } from "@/lib/supabase/queries";
import { siteConfig } from "@/config/site";

export default async function DashboardPage() {
  const subscription = await getSubscription();

  if (!subscription) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <h2 className="text-2xl font-bold">プロプランにアップグレード</h2>
        <p className="text-muted-foreground">
          全機能をご利用いただくには、プロプランへの登録が必要です。
        </p>
        <a
          href="/#pricing"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {siteConfig.pricing.plan.priceDisplay}/{siteConfig.pricing.plan.interval} で始める
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ダッシュボード</h1>
      <Card>
        <CardHeader>
          <CardTitle>ようこそ</CardTitle>
          <CardDescription>
            ここにプロダクト固有のメイン機能を配置してください。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            このカードを削除して、あなたのプロダクトのコア機能に置き換えてください。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

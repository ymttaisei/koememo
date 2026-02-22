import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getUser, getProfile, getSubscription } from "@/lib/supabase/queries";
import { createPortalSession } from "@/actions/portal";

export default async function SettingsPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  const profile = await getProfile();
  const subscription = await getSubscription();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">設定</h1>

      <Card>
        <CardHeader>
          <CardTitle>アカウント情報</CardTitle>
          <CardDescription>あなたのアカウント情報です。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div>
            <p className="text-sm text-muted-foreground">お名前</p>
            <p className="font-medium">{profile?.full_name || "未設定"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">メールアドレス</p>
            <p className="font-medium">{user.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>サブスクリプション</CardTitle>
          <CardDescription>
            プランの管理・解約はStripeの管理画面から行えます。
          </CardDescription>
        </CardHeader>
        <CardContent>
          {subscription ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">ステータス</p>
                <p className="font-medium capitalize">{subscription.status}</p>
              </div>
              <form action={createPortalSession}>
                <Button variant="outline">サブスクリプションを管理</Button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                現在、無料プランをご利用中です。
              </p>
              <a
                href="/#pricing"
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                プロプランにアップグレード
              </a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

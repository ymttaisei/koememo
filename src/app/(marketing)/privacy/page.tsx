import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <h1 className="mb-8 text-3xl font-bold">プライバシーポリシー</h1>
      <div className="prose prose-sm text-muted-foreground">
        <p>
          {siteConfig.legal.companyName}
          （以下「当社」）は、本ウェブサイト上で提供するサービス「
          {siteConfig.nameJa}
          」における、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシーを定めます。
        </p>
        <p className="mt-4">
          ※ このページはテンプレートです。実際のサービスに合わせて内容を更新してください。
        </p>
      </div>
    </div>
  );
}

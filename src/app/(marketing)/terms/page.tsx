import { siteConfig } from "@/config/site";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <h1 className="mb-8 text-3xl font-bold">利用規約</h1>
      <div className="prose prose-sm text-muted-foreground">
        <p>
          この利用規約（以下「本規約」）は、{siteConfig.legal.companyName}
          （以下「当社」）が提供するサービス「{siteConfig.nameJa}
          」（以下「本サービス」）の利用条件を定めるものです。
        </p>
        <p className="mt-4">
          ※ このページはテンプレートです。実際のサービスに合わせて内容を更新してください。
        </p>
      </div>
    </div>
  );
}

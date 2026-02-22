export const siteConfig = {
  // ============================================
  // Basic Info — CHANGE THESE FOR EACH PRODUCT
  // ============================================
  name: "SaaSName",
  nameJa: "SaaS名",
  description: "One-line English description",
  descriptionJa: "プロダクトの一行説明",
  url: "https://example.com",

  creator: {
    name: "Your Name",
    xHandle: "@yourhandle",
    url: "https://x.com/yourhandle",
  },

  // ============================================
  // Landing Page Content
  // ============================================
  hero: {
    badge: "新登場",
    title: "ここにキャッチコピー",
    subtitle:
      "ここに補足説明を2-3行で。ユーザーの痛みに刺さる文言を書く。",
    cta: "無料で始める",
    ctaSecondary: "詳しく見る",
  },

  features: [
    {
      icon: "Zap" as const,
      title: "機能1のタイトル",
      description: "機能1の説明。ユーザーにとっての価値を明確に。",
    },
    {
      icon: "Shield" as const,
      title: "機能2のタイトル",
      description: "機能2の説明。",
    },
    {
      icon: "Clock" as const,
      title: "機能3のタイトル",
      description: "機能3の説明。",
    },
  ],

  pricing: {
    title: "シンプルな料金プラン",
    subtitle: "年間プランのみ。シンプルで分かりやすい。",
    plan: {
      name: "プロプラン",
      price: 4800,
      priceDisplay: "¥4,800",
      interval: "年" as const,
      stripePriceId: "price_xxx",
      features: [
        "機能A",
        "機能B",
        "機能C",
        "優先サポート",
      ],
    },
  },

  faq: [
    {
      question: "無料プランはありますか？",
      answer:
        "基本機能は無料でお使いいただけます。プロプランでは全機能がご利用可能です。",
    },
    {
      question: "返金はできますか？",
      answer: "購入後14日以内であれば全額返金いたします。",
    },
    {
      question: "支払い方法は？",
      answer:
        "クレジットカード（Visa, Mastercard, AMEX）に対応しています。",
    },
  ],

  cta: {
    title: "今すぐ始めましょう",
    subtitle: "〇〇を効率化して、もっと大事なことに時間を使おう。",
    button: "無料で始める",
  },

  // ============================================
  // Dashboard Navigation
  // ============================================
  dashboardNav: [
    { title: "ダッシュボード", href: "/dashboard", icon: "LayoutDashboard" as const },
    { title: "設定", href: "/settings", icon: "Settings" as const },
  ],

  // ============================================
  // Links & Legal
  // ============================================
  links: {
    x: "https://x.com/yourhandle",
    github: "",
    productHunt: "",
  },

  legal: {
    companyName: "Your Name",
    termsUrl: "/terms",
    privacyUrl: "/privacy",
  },

  email: {
    from: "SaaS名 <noreply@example.com>",
    replyTo: "support@example.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;

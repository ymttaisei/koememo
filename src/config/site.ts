export const siteConfig = {
  // ============================================
  // Basic Info
  // ============================================
  name: "KoeMemo",
  nameJa: "声メモAI",
  description: "Transform your voice into organized text with AI",
  descriptionJa: "喋るだけで、考えがまとまる。声メモAIサービス",
  url: "https://koememo.com",

  creator: {
    name: "KoeMemo Team",
    xHandle: "@koememo_ai",
    url: "https://x.com/koememo_ai",
  },

  // ============================================
  // Landing Page Content
  // ============================================
  hero: {
    badge: "無料で今すぐ試せる",
    title: "喋るだけで、考えがまとまる。",
    subtitle:
      "会議の後、移動中、寝る前。思いついたことを声に出すだけ。AIがあなたの話し言葉を、読みやすい文章に自動で整理します。もう「メモし忘れた」はありません。",
    cta: "無料で始める",
    ctaSecondary: "機能を見る",
  },

  features: [
    {
      icon: "Mic" as const,
      title: "ワンタップ録音",
      description:
        "ボタンひとつで録音開始。アプリを開いて押すだけ。移動中でも、会議直後でも、思いついた瞬間を逃しません。",
    },
    {
      icon: "Sparkles" as const,
      title: "AI自動整理",
      description:
        "散らかった話し言葉を、読みやすい文章に自動変換。「えーと」「あのー」も消えて、プロが書いたような文章に。",
    },
    {
      icon: "FileText" as const,
      title: "3つの出力形式",
      description:
        "メモ・箇条書き・議事録。用途に合わせて選ぶだけ。会議後は議事録、アイデア出しは箇条書き。",
    },
    {
      icon: "Shield" as const,
      title: "安心のプライバシー",
      description:
        "録音データはサーバーに保存されません。文字起こし後に自動削除。あなたの声は、テキストになった瞬間に消えます。",
    },
  ],

  pricing: {
    title: "シンプルな料金プラン",
    subtitle: "まずは無料でお試し。気に入ったらProへ。",
    plan: {
      name: "Proプラン",
      price: 9800,
      priceDisplay: "¥9,800",
      interval: "年" as const,
      stripePriceId: "price_xxx",
      features: [
        "録音回数 無制限",
        "最大10分の長時間録音",
        "3つの出力形式",
        "メモ履歴の無制限保存",
        "優先サポート",
      ],
    },
  },

  faq: [
    {
      question: "無料プランはありますか？",
      answer:
        "はい。無料プランでは1日3回まで、1回あたり最大3分の録音が可能です。Proプランにアップグレードすると、回数無制限・最大10分の録音が利用できます。",
    },
    {
      question: "どんな言語に対応していますか？",
      answer:
        "日本語に最適化していますが、英語・中国語・韓国語など主要な言語にも対応しています。",
    },
    {
      question: "録音データはどうなりますか？",
      answer:
        "録音データはAIによる文字起こし処理にのみ使用され、サーバーには保存されません。処理完了後に自動的に削除されます。",
    },
    {
      question: "長い会議でも使えますか？",
      answer:
        "Proプランでは最大10分の録音に対応しています。長い会議は区切って録音することで、より正確な整理結果が得られます。",
    },
    {
      question: "返金はできますか？",
      answer:
        "購入後14日以内であれば全額返金いたします。お問い合わせフォームよりご連絡ください。",
    },
  ],

  cta: {
    title: "声で考える習慣を、今日から。",
    subtitle:
      "もうメモの心配はいりません。ボタンを押して話すだけで、あなたの考えが整理されたテキストになります。",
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
    x: "https://x.com/koememo_ai",
    github: "",
    productHunt: "",
  },

  legal: {
    companyName: "KoeMemo",
    termsUrl: "/terms",
    privacyUrl: "/privacy",
  },

  email: {
    from: "KoeMemo <noreply@koememo.com>",
    replyTo: "support@koememo.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;

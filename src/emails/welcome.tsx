import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
} from "@react-email/components";
import { siteConfig } from "@/config/site";

interface WelcomeEmailProps {
  name: string;
}

export default function WelcomeEmail({ name }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>KoeMemoへようこそ — 喋るだけで、考えがまとまる。</Preview>
      <Body style={{ fontFamily: "sans-serif", backgroundColor: "#f6f6f6" }}>
        <Container
          style={{
            backgroundColor: "#ffffff",
            padding: "40px",
            borderRadius: "8px",
            margin: "40px auto",
            maxWidth: "480px",
          }}
        >
          <Heading style={{ fontSize: "24px", marginBottom: "16px" }}>
            🎙️ KoeMemoへようこそ！
          </Heading>
          <Text style={{ fontSize: "16px", lineHeight: "1.6" }}>
            {name ? `${name}さん、` : ""}ご登録ありがとうございます。
          </Text>
          <Text style={{ fontSize: "16px", lineHeight: "1.6" }}>
            KoeMemoは、あなたの声を整理されたテキストに変換するAIメモサービスです。
            ボタンを押して話すだけ。もう「メモし忘れた」はありません。
          </Text>
          <Link
            href={`${siteConfig.url}/dashboard`}
            style={{
              display: "inline-block",
              backgroundColor: "#e11d48",
              color: "#ffffff",
              padding: "12px 24px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "600",
              marginTop: "16px",
            }}
          >
            最初のメモを録音する →
          </Link>
          <Text
            style={{
              fontSize: "13px",
              color: "#6b7280",
              marginTop: "24px",
              lineHeight: "1.6",
            }}
          >
            無料プランでは1日3回まで録音できます。Proプランにアップグレードすると無制限にご利用いただけます。
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

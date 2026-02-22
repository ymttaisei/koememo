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
      <Preview>{siteConfig.nameJa}へようこそ</Preview>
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
            {siteConfig.nameJa}へようこそ！
          </Heading>
          <Text style={{ fontSize: "16px", lineHeight: "1.6" }}>
            {name ? `${name}さん、` : ""}ご登録ありがとうございます。
          </Text>
          <Text style={{ fontSize: "16px", lineHeight: "1.6" }}>
            さっそく使い始めましょう。
          </Text>
          <Link
            href={`${siteConfig.url}/dashboard`}
            style={{
              display: "inline-block",
              backgroundColor: "#0a0a0a",
              color: "#ffffff",
              padding: "12px 24px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "600",
              marginTop: "16px",
            }}
          >
            ダッシュボードを開く
          </Link>
        </Container>
      </Body>
    </Html>
  );
}

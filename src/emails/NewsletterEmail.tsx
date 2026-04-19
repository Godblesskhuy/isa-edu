import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export function NewsletterEmail() {
  return (
    <Html lang="mn">
      <Head />
      <Preview>ISA Academy — Шинэ сургалтууд, хямдрал</Preview>
      <Body style={{ backgroundColor: "#faf8f4", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
          {/* Header */}
          <Section style={{ textAlign: "center" as const, marginBottom: "32px" }}>
            <Text style={{ fontSize: "28px", fontWeight: "700", color: "#b8860b", margin: "0 0 4px 0", fontFamily: "Georgia, serif" }}>
              ISA
            </Text>
            <Text style={{ color: "#7f8c8d", fontSize: "12px", margin: "0", letterSpacing: "2px", textTransform: "uppercase" as const }}>
              Олон Улсын Стандартын Академи
            </Text>
          </Section>

          {/* Main */}
          <Section style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "40px", border: "1px solid rgba(184,134,11,0.12)" }}>
            <Text style={{ fontSize: "22px", fontWeight: "700", color: "#0f1923", margin: "0 0 16px 0", fontFamily: "Georgia, serif" }}>
              Сайн уу! 👋
            </Text>
            <Text style={{ fontSize: "15px", color: "#2c3e50", lineHeight: "1.7", margin: "0 0 24px 0" }}>
              Энэ 7 хоногт ISA Academy-т шинэ сургалтууд болон онцгой хямдралтай танилцаарай.
            </Text>

            {/* Featured course */}
            <Section style={{ backgroundColor: "#faf8f4", borderRadius: "12px", padding: "20px 24px", marginBottom: "24px" }}>
              <Text style={{ fontSize: "12px", color: "#b8860b", fontWeight: "700", textTransform: "uppercase" as const, letterSpacing: "1px", margin: "0 0 8px 0" }}>
                ⭐ Онцгой санал
              </Text>
              <Text style={{ fontSize: "16px", fontWeight: "700", color: "#0f1923", margin: "0 0 8px 0" }}>
                ISO 9001 Lead Auditor — 20% хямдрал
              </Text>
              <Text style={{ fontSize: "14px", color: "#7f8c8d", margin: "0 0 16px 0" }}>
                IRCA бүртгэлтэй, олон улсын хүлээн зөвшөөрөлтэй сургалт. Зөвхөн энэ сард.
              </Text>
              <Button href="https://isa.edu.mn/courses" style={{ backgroundColor: "#b8860b", color: "#ffffff", padding: "12px 28px", borderRadius: "8px", fontWeight: "700", fontSize: "14px", textDecoration: "none", display: "inline-block" }}>
                Дэлгэрэнгүй →
              </Button>
            </Section>

            <Text style={{ fontSize: "15px", color: "#2c3e50", lineHeight: "1.7", margin: "0 0 24px 0" }}>
              Бүртгэлтэй хэрэглэгчид манай бүх HD видео хичээлүүд болон онлайн шалгалтад хандах эрхтэй.
            </Text>

            <Button href="https://isa.edu.mn/courses" style={{ backgroundColor: "#0f1923", color: "#ffffff", padding: "14px 32px", borderRadius: "10px", fontWeight: "700", fontSize: "15px", textDecoration: "none", display: "inline-block" }}>
              Сургалтууд үзэх →
            </Button>
          </Section>

          <Hr style={{ border: "none", borderTop: "1px solid rgba(184,134,11,0.12)", margin: "32px 0" }} />

          <Section style={{ textAlign: "center" as const }}>
            <Text style={{ color: "#7f8c8d", fontSize: "12px", margin: "4px 0" }}>
              📞 7711-9218 &nbsp;|&nbsp; 📧 info@isa.edu.mn
            </Text>
            <Text style={{ color: "#7f8c8d", fontSize: "12px", margin: "4px 0" }}>
              <Link href="https://isa.edu.mn/unsubscribe" style={{ color: "#b8860b", textDecoration: "underline" }}>
                Бүртгэлээс гарах
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

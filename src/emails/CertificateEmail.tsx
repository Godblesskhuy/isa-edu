import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Section,
  Text,
} from "@react-email/components";

interface CertificateEmailProps {
  name: string;
  certificateNo: string;
  courseName: string;
  issuedAt: Date;
}

export function CertificateEmail({
  name,
  certificateNo,
  courseName,
  issuedAt,
}: CertificateEmailProps) {
  const date = new Intl.DateTimeFormat("mn-MN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(issuedAt));

  return (
    <Html lang="mn">
      <Head />
      <Body style={{ backgroundColor: "#0f1923", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
          {/* Header */}
          <Section style={{ textAlign: "center" as const, marginBottom: "32px" }}>
            <Text style={{ fontSize: "40px", fontWeight: "700", color: "#b8860b", margin: "0 0 8px 0", fontFamily: "Georgia, serif" }}>
              🎓
            </Text>
            <Text style={{ fontSize: "28px", fontWeight: "700", color: "#ffffff", margin: "0 0 4px 0", fontFamily: "Georgia, serif" }}>
              ГЕРЧИЛГЭЭ
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", margin: "0" }}>
              ISA — Олон Улсын Стандартын Академи
            </Text>
          </Section>

          {/* Certificate */}
          <Section style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "40px", border: "2px solid #b8860b" }}>
            <Text style={{ textAlign: "center" as const, color: "#b8860b", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 8px 0" }}>
              Certificate No.
            </Text>
            <Text style={{ textAlign: "center" as const, fontFamily: "monospace", fontSize: "16px", fontWeight: "700", color: "#0f1923", margin: "0 0 32px 0" }}>
              {certificateNo}
            </Text>

            <Text style={{ textAlign: "center" as const, fontSize: "14px", color: "#7f8c8d", margin: "0 0 8px 0" }}>
              Энэхүү гэрчилгээг
            </Text>
            <Text style={{ textAlign: "center" as const, fontFamily: "Georgia, serif", fontSize: "28px", fontWeight: "700", color: "#0f1923", margin: "0 0 24px 0" }}>
              {name}
            </Text>
            <Text style={{ textAlign: "center" as const, fontSize: "14px", color: "#7f8c8d", margin: "0 0 8px 0" }}>
              нэртэй суралцагчид олгогдлоо
            </Text>
            <Text style={{ textAlign: "center" as const, fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: "600", color: "#0f1923", margin: "0 0 32px 0", lineHeight: "1.4" }}>
              "{courseName}"
            </Text>
            <Text style={{ textAlign: "center" as const, fontSize: "14px", color: "#7f8c8d", margin: "0 0 4px 0" }}>
              Огноо
            </Text>
            <Text style={{ textAlign: "center" as const, fontWeight: "700", color: "#b8860b", margin: "0" }}>
              {date}
            </Text>
          </Section>

          <Section style={{ textAlign: "center" as const, marginTop: "32px" }}>
            <Link href={`https://isa.edu.mn/verify/${certificateNo}`} style={{ color: "#b8860b", fontSize: "13px", textDecoration: "underline" }}>
              ↗ Гэрчилгээг баталгаажуулах
            </Link>
          </Section>

          <Hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.1)", margin: "32px 0" }} />

          <Section style={{ textAlign: "center" as const }}>
            <Text style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", margin: "4px 0" }}>
              📞 7711-9218 &nbsp;|&nbsp; 📧 info@isa.edu.mn
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

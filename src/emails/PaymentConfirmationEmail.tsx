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

interface PaymentConfirmationProps {
  name: string;
  orderNo: string;
  courses: string[];
  totalAmount: number;
}

export function PaymentConfirmationEmail({
  name,
  orderNo,
  courses,
  totalAmount,
}: PaymentConfirmationProps) {
  const formatted = new Intl.NumberFormat("mn-MN").format(totalAmount);

  return (
    <Html lang="mn">
      <Head />
      <Body style={{ backgroundColor: "#faf8f4", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
          {/* Header */}
          <Section style={{ textAlign: "center" as const, marginBottom: "32px" }}>
            <Text style={{ fontSize: "32px", fontWeight: "700", color: "#b8860b", margin: "0 0 4px 0", fontFamily: "Georgia, serif" }}>
              ✅ Төлбөр амжилттай
            </Text>
          </Section>

          {/* Main */}
          <Section style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "40px", border: "1px solid rgba(184,134,11,0.12)" }}>
            <Text style={{ fontSize: "20px", fontWeight: "700", color: "#0f1923", margin: "0 0 8px 0" }}>
              Сайн уу, {name}!
            </Text>
            <Text style={{ fontSize: "15px", color: "#2c3e50", lineHeight: "1.7", margin: "0 0 24px 0" }}>
              Таны төлбөр амжилттай төлөгдлөө. Та доорх сургалтаар бүртгэгдлээ:
            </Text>

            {/* Order details */}
            <Section style={{ backgroundColor: "#faf8f4", borderRadius: "12px", padding: "20px 24px", marginBottom: "24px" }}>
              <Text style={{ fontSize: "12px", color: "#7f8c8d", margin: "0 0 8px 0", textTransform: "uppercase" as const, letterSpacing: "1px" }}>
                Захиалгын дугаар
              </Text>
              <Text style={{ fontSize: "18px", fontWeight: "700", color: "#0f1923", margin: "0 0 16px 0", fontFamily: "monospace" }}>
                {orderNo}
              </Text>
              <Text style={{ fontSize: "12px", color: "#7f8c8d", margin: "0 0 8px 0", textTransform: "uppercase" as const }}>
                Сургалтууд
              </Text>
              {courses.map((course, i) => (
                <Text key={i} style={{ fontSize: "14px", color: "#2c3e50", margin: "4px 0", fontWeight: "600" }}>
                  • {course}
                </Text>
              ))}
              <Hr style={{ border: "none", borderTop: "1px solid rgba(184,134,11,0.12)", margin: "16px 0" }} />
              <Text style={{ fontSize: "20px", fontWeight: "700", color: "#b8860b", textAlign: "right" as const, margin: "0" }}>
                {formatted}₮
              </Text>
            </Section>

            <Button href="https://isa.edu.mn/dashboard" style={{ backgroundColor: "#b8860b", color: "#ffffff", padding: "14px 32px", borderRadius: "10px", fontWeight: "700", fontSize: "15px", textDecoration: "none", display: "inline-block" }}>
              Dashboard руу орно уу →
            </Button>
          </Section>

          <Hr style={{ border: "none", borderTop: "1px solid rgba(184,134,11,0.12)", margin: "32px 0" }} />

          <Section style={{ textAlign: "center" as const }}>
            <Text style={{ color: "#7f8c8d", fontSize: "12px", margin: "4px 0" }}>
              📞 7711-9218 &nbsp;|&nbsp; 📧 info@isa.edu.mn
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

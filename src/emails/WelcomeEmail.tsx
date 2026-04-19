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

interface WelcomeEmailProps {
  name: string;
  email: string;
}

export function WelcomeEmail({ name, email }: WelcomeEmailProps) {
  return (
    <Html lang="mn">
      <Head />
      <Preview>ISA Academy — Таны бүртгэл амжилттай боллоо</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* Header */}
          <Section style={styles.header}>
            <Text style={styles.logo}>ISA</Text>
            <Text style={styles.headerSub}>Олон Улсын Стандартын Академи</Text>
          </Section>

          {/* Main */}
          <Section style={styles.main}>
            <Text style={styles.greeting}>Сайн уу, {name}!</Text>
            <Text style={styles.text}>
              Та ISA — Олон Улсын Стандартын Академид амжилттай бүртгэгдлээ.
            </Text>
            <Text style={styles.text}>
              Одоо дараах боломжуудад хандах боломжтой:
            </Text>

            <Section style={styles.features}>
              <Text style={styles.featureItem}>🎥 HD видео хичээлүүд</Text>
              <Text style={styles.featureItem}>📝 Онлайн шалгалт</Text>
              <Text style={styles.featureItem}>📜 Олон улсын сертификат</Text>
              <Text style={styles.featureItem}>💬 Мэргэжилтний зөвлөгөө</Text>
            </Section>

            <Button href="https://isa.edu.mn/courses" style={styles.button}>
              Сургалт сонгох →
            </Button>
          </Section>

          <Hr style={styles.hr} />

          {/* Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              📞 7711-9218 &nbsp;|&nbsp; 📧 info@isa.edu.mn
            </Text>
            <Text style={styles.footerText}>
              © 2026 ISA — Олон Улсын Стандартын Академи
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#faf8f4",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "32px",
  },
  logo: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#b8860b",
    margin: "0 0 4px 0",
    fontFamily: "Georgia, serif",
  },
  headerSub: {
    color: "#7f8c8d",
    fontSize: "12px",
    margin: "0",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
  },
  main: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "40px",
    border: "1px solid rgba(184,134,11,0.12)",
  },
  greeting: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#0f1923",
    margin: "0 0 16px 0",
    fontFamily: "Georgia, serif",
  },
  text: {
    fontSize: "15px",
    color: "#2c3e50",
    lineHeight: "1.7",
    margin: "0 0 16px 0",
  },
  features: {
    backgroundColor: "#faf8f4",
    borderRadius: "12px",
    padding: "20px 24px",
    marginBottom: "24px",
  },
  featureItem: {
    fontSize: "14px",
    color: "#2c3e50",
    margin: "8px 0",
  },
  button: {
    backgroundColor: "#b8860b",
    color: "#ffffff",
    padding: "14px 32px",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "15px",
    textDecoration: "none",
    display: "inline-block",
  },
  hr: {
    border: "none",
    borderTop: "1px solid rgba(184,134,11,0.12)",
    margin: "32px 0",
  },
  footer: {
    textAlign: "center" as const,
  },
  footerText: {
    color: "#7f8c8d",
    fontSize: "12px",
    margin: "4px 0",
  },
};

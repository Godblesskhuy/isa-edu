# ISA Academy — Олон Улсын Стандартын Академи

Premium LMS платформ. Next.js 14 App Router, Prisma ORM, Supabase PostgreSQL.

**Live:** https://isa.edu.mn

---

## 🏗️ Архитектур

```
Frontend (Vercel)     ← Next.js 14 + TypeScript + Tailwind CSS
Database (Supabase)  ← PostgreSQL + PgBouncer pooling
Auth (NextAuth v5)   ← Database sessions
Payments            ← Qpay Mongolia API
Email               ← Resend + React Email
PDF Certificates    ← @react-pdf/renderer
```

---

## 🚀 Эхлүүлэх

### 1. Орчин бэлтгэх

```bash
node -v  # >= 18.17.0
npm install
```

### 2. Environment Variables

Supabase Dashboard → Project Settings → Database → Connection String

```bash
# .env.local
DATABASE_URL="postgresql://postgres:<PASSWORD>@db.<REF>.supabase.co:5432/postgres"
NEXTAUTH_SECRET="<32-char-random-string>"
NEXTAUTH_URL="https://isa.edu.mn"
RESEND_API_KEY="re_xxxx"        # email илгээх
QPAY_PARTNER_ID="xxx"
QPAY_SECRET_KEY="xxx"
QPAY_MERCHANT_ID="xxx"
```

### 3. Локал ажиллуулах

```bash
npm run dev
# → http://localhost:3000
```

Supabase CLI тунд холбогдох (локал тест):
```bash
npx supabase link --project-ref <ref>
npx supabase db push
```

---

## 📁 Бүтэц

```
src/
├── app/
│   ├── (marketing)/      # Нүүр, курсууд, блог, ном
│   ├── (lms)/            # Dashboard, video player, learn page
│   ├── (admin)/          # Admin panel
│   ├── api/              # API routes (auth, qpay, quiz, etc.)
│   └── verify/           # Гэрчилгээ шалгах (public)
├── components/
│   ├── marketing/        # Hero, CourseCard, LmsSection
│   ├── lms/              # VideoPlayer, QuizEngine
│   └── checkout/         # Qpay components
├── lib/
│   ├── prisma.ts         # DB client
│   ├── auth.ts            # NextAuth config
│   ├── qpay.ts            # Qpay API wrapper
│   ├── resend.ts          # Email (lazy init)
│   └── utils.ts           # Helpers
└── emails/
    └── *.tsx             # React Email templates
prisma/
└── schema.prisma         # Database schema (UUID IDs)
```

---

## 🎯 Бүх боломжууд

### 1. Видео сургалтууд
- ISO стандартууд: 9001, 14001, 45001, 22000, 27001 гэх мэт
- Үнэгүй / Төлбөртэй курсууд
- Модуль болон хичээлүүд
- Video URL, duration, description

### 2. Бүртгэл ба Нэвтрэх
- NextAuth v5 + Prisma adapter
- Session strategy: database
- Newsletter subscriber жагсаалт
- **Админ:** `admin@isa.edu.mn` / `admin123`

### 3. Төлбөр (Qpay)
- `/api/qpay/invoice` — invoice үүсгэх
- `/api/qpay/webhook` — баталгаажуулалт хүлээн авах
- `/checkout` — төлбөрийн хуудас
- Order tracking by orderNo

### 4. Coupons / Хөнгөлөлт
- `/api/coupons/validate` — купон шалгах
- `discountPercent`, `validUntil`

### 5. Enrollment
- `/api/enrollments` — бүртгэл үүсгэх
- `/courses/[slug]/learn` — сургалт үргэлжлүүлэх
- Progress tracking: `/api/progress`

### 6. Quiz / Шалгалт
- Олон асуулттай шалгалт
- Options array + correctAnswer index
- `/api/quiz/submit`

### 7. Certificate / Гэрчилгээ
- `/api/certificates/generate` — PDF үүсгэх
- `/verify/[certificateNo]` — public шалгах
- QR code кодотой
- `@react-pdf/renderer`

### 8. Organization / Consultation Request
- `/api/organization-request`
- `/api/consulting-request`

### 9. Books / Ном
- `/api/books` — номны жагсаалт
- `Book`: title, author, price, pdfUrl

### 10. Блог + Auto-Newsletter
- `/blog` — нийтлэлүүд DB-с
- `/admin/blog` — админ нийтлэл үүсгэх
- **Auto-newsletter:** шинэ нийтлэл `published=true` болсон үед бүх subscriber-д email
- Slugify автоматаар title-с

---

## 🔐 Рольүүд

| Роль | Эрх |
|------|------|
| `STUDENT` | Dashboard, video, quiz, certificate |
| `ADMIN` | Бүх эрх + admin panel |

---

## 💳 Qpay Integration

1. Qpay Developer Portal → App үүсгэх
2. `QPAY_PARTNER_ID`, `QPAY_SECRET_KEY`, `QPAY_MERCHANT_ID` авах
3. Webhook URL: `https://isa.edu.mn/api/qpay/webhook`

Webhook нь:
- Захиалгын статусыг `PAID` болгоно
- Automatically enrollment хийнэ
- Confirmation email илгээнэ

---

## 📧 Email Templates

| Trigger | Template |
|---------|----------|
| Бүртгэл | `WelcomeEmail.tsx` |
| Шинэ блог нийтлэл | `NewPostEmail.tsx` |
| Төлбөр | `PaymentConfirmationEmail.tsx` |
| Сертификат | `CertificateEmail.tsx` |

---

## 🔒 Deployment (Vercel)

```bash
npx vercel --prod
```

Vercel Project Settings → Environment Variables руу нэмнэ:
- `DATABASE_URL` — Supabase connection string
- `NEXTAUTH_SECRET` — нууц түлхүүр
- `NEXTAUTH_URL` — https://isa.edu.mn
- `RESEND_API_KEY` — email илгээх

**Build command:** `npm run build` (Prisma generate + Next build автоматаар)

---

## 🧪 Testing

```bash
npm run lint   # ESLint
npm run build  # Production build шалгах
```

---

## ⚠️ Анхааруулалтууд

- **Supabase Free plan:** IP allowlist байхгүй — бүх IP-ээс холбогдоно
- **Prisma UUID:** `gen_random_uuid()::text` ашиглана (`cuid` биш)
- **Email lazy init:** `resend.ts` нь `sendEmail()` дуудагдах үед л init хийнэ (build алдааныг зайлсхийх)
- **force-dynamic:** Бүх API routes + DB хамаарах хуудсууд `export const dynamic = "force-dynamic"`

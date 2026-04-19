# ISA — Олон Улсын Стандартын Академи
## Функциональ Шаардлагуудын Тайлбар (v1.0)

---

## 1. Видео сургалт

### 1.1 Төлбөргүй сургалт
- Хэн ч бүртгэлгүйгээр үзэх боломжтой
- Landing page / courses хуудсанд бүгд харагдана
- Бүртгэлтэй хэрэглэгч progress хадгална

### 1.2 Төлбөртэй сургалт
- Зөвхөн төлбөр хийсэн хэрэглэгчид үзэх эрхтэй
- `Enrollment` моделд `paymentStatus: PAID` байх шаардлагатай
- Төлбөр буцаах (refund) — admin хүн manual удирдана

### 1.3 Видео тоглуулах
- HTML5 video player — CloudFront CDN URL-ээр
- Progress tracking — 10 секунд тутамд `POST /api/progress`
- Дууссан хичээлүүд checkmark-тэй харагдана
- Дараагийн хичээл рүү автоматаар шилжих

---

## 2. Сургалтын бүртгэл ба хуваарь

### 2.1 Бүртгэл
- Хэрэглэгч → Course руу enrollment үүсгэнэ
- `status: ENROLLED | IN_PROGRESS | COMPLETED`
- Бүртгэлтийн огноо автоматаар хадгалагдана

### 2.2 Хуваарь (Schedule)
- Admin/instructor — `CourseSchedule` үүсгэнэ
  - Эхлэх огноо (`startDate`)
  - Дуусах огноо (`endDate`)
  - Хот/балбар (`location`)
  - Багш (`instructorId`)
- Хэрэглэгч — өөрийн бүртгэлтэй хуваарийг dashboard-д харна

---

## 3. Шалгалт авах

### 3.1 Quiz Engine
- `Quiz` → олон `Question`
- `Question.type`: `MULTIPLE_CHOICE | TRUE_FALSE | SHORT_ANSWER`
- Сонголт бүр `order: number` — randomize хийх боломжтой

### 3.2 Шалгалт өгөх
- Нэг удаагийн оролдлого — retry бүртгэлтэй
- 60 минут хугацаатай (quiz тус бүрт configurable)
- `isPassed` threshold: default 70% (admin тохируулна)
- Дуусах үед result харуулна — оноо, зөв/буруу хариултууд

### 3.3Retry
- Буусан бол retry тоо хязгаарласан бол允许
- Retry хийх бүрд шинэ random question order

---

## 4. Гэрчилгээ гаргах

### 4.1 Гаргах нөхцөл
- Course-ийн бүх video Дууссан
- Quiz PASSED

### 4.2 Certificate өгөх
- `Certificate` модел: `uniqueCode` (UUID)
- QR code — `https://isa.edu.mn/verify/{code}` хаяг руу
- Public verification page — нэр, огноо, course нэр харуулна
- PDF гаргаж авах боломжтой (admin & student)
- Email автоматаар явуулна

### 4.3 Certificate дизайн
- ISA лого, course нэр, student нэр, mentor нэр, огноо, unique code

---

## 5. Төлбөрийн систем — Qpay Mongolia

### 5.1 Qpay Integration
```
Төлбөр хийх үед:
1. Backend → Qpay API руу invoice үүсгэнэ
2. Qpay checkout_url буцаана
3. User → Qpay руу redirect
4. Төлбөр дуусах → Qpay webhook → /api/qpay/webhook
5. Order.status = 'PAID' → Enrollment үүсгэнэ
6. Confirmation email илгээнэ
```

### 5.2 Үнийн санал (Price Quote)
- Хувь хүн: нэг курсийн үнэ
- Байгууллага: хэдэн хүн, ямар сургалт → custom үнийн санал
- `Quote` модел: `organizationName, employeeCount, courseId, status: PENDING|SENT|ACCEPTED|DECLINED`
- Admin — email/тусгай хаягаар үнийн санал илгээнэ

### 5.3 Нэхэмжлэх (Invoice)
- `Invoice` модел: `orderId`, `qpayInvoiceId`, `amount`, `status`
- User — өөрийн invoice жагсаалт харна
- PDF invoice татах боломжтой

---

## 6. Купон хямдрал

### 6.1 Купон төрлүүд
| Төрөл | Нөхцөл | Хөнгөлөлт |
|-------|--------|-----------|
| `GROUP_DISCOUNT` | 3+ хүн суралцвал | % хөнгөлөлт |
| `BULK` | X+ захиалга | ₮ хөнгөлөлт |
| `FIRST_ORDER` | Анхны захиалга | % хөнгөлөлт |
| `MANUAL` | Кодоор оруулсан | % эсвэл ₮ |

### 6.2 `GROUP_DISCOUNT` — автомат тооцоо
- Order үүсэх үед хэрэглэгчийн буужуулалтуудын тоог шалгана
- Хэрэв 3+ байвал автоматаар `groupDiscountApplied: true`
- Admin — хэдэн хүн болоход хөнгөлөлттэйг тохируулна (`minGroupSize`, `discountPercent`)

### 6.3 Купон код
- `Coupon.code` — Unique string
- `maxUsageCount` — нийт хэдэн удаа ашиглаж болох
- `expiresAt` — хүчинтэй огноо

---

## 7. Байгууллагын үнийн санал авах

### 7.1 Форм
- Байгууллагын нэр
- Утас, имейл
- Ажилтны тоо
- Сонгосон сургалт/хичээл
- Нэмэлт мэдээлэл

### 7.2 Урсгал
1. User форм бөглөнө → `Quote` моделд `status: PENDING`
2. Admin notification — email + dashboard
3. Admin үнийн санал үүсгэнэ → `status: SENT`
4. Байгууллага үнийн санал хүлээн авна
5. Хариу өгнө → `status: ACCEPTED | DECLINED`

---

## 8. Зөвлөн сургах үйлчилгээний үнийн санал авах

### 8.1 Форм
- Компанийн нэр
- Холбоо барих мэдээлэл
- Зөвлөх сургалтын сэдэв/чиглэл
- Хүлээлт/зорилго
- Хугацааны хүсэлт

### 8.2 Урсгал
- `ConsultingQuote` модел — `status: PENDING|SENT|ACCEPTED|DECLINED`
- Admin dashboard — жагсаалт, үнийн санал үүсгэх удирлага
- Email notification

---

## 9. Гарын авлага, ном, сэтгүүл зарах

### 9.1 Бүтээгдэхүүн
- `Product` модел: `title`, `type: BOOK|MANUAL|MAGAZINE`, `price`, `coverImage`, `description`
- Admin — бүтээгдэхүүн нэмэх, edit, delete
- `ProductInventory` —库存 management

### 9.2 Захиалга
- Cart → Checkout → Qpay төлбөр
- `Order` → `OrderItem` (course эсвэл product)
- Downloadable бүтээгдэхүүн → төлсний дараа линк өгнө
- Физик бүтээгдэхүүн → хаягтай (`shippingAddress` field)

---

## 10. Мэдээ / Newsletter автомат мэдээлэл

### 10.1 Шинэ мэдээ
- Admin — `News` модел үүсгэнэ: `title`, `content`, `publishedAt`, `status: DRAFT|PUBLISHED`

### 10.2 Автомат мэдээлэл
- `News` PUBLISHED болсны дараа:
- `Subscriber` моделд бүртгэлтэй бүх имейл руу email явуулна
- Background job — `Queue` эсвэл cron job
- `NewsEmail` template: title + excerpt + `Read more` линк

### 10.3 Subscribe
- Landing page / footer — `email` оруулах форм
- `Subscriber` модел: `email`, `isActive`, `subscribedAt`
- Unsubscribe линк — email дотор

---

## 11. Database Schema Summary

```
User
├── id, email, passwordHash, firstName, lastName, role
├── phone, organization (optional)
└── enrollments[], certificates[], orders[], subscriptions[]

Course
├── id, title, description, price, isFree
├── thumbnail, instructorId
├── schedule (startDate, endDate, location)
└── modules[] → lessons[]

Module
├── id, courseId, title, order
└── lessons[]

Lesson
├── id, moduleId, title, videoUrl, durationSeconds
├── order, isFreePreview
└── progress[]

Quiz
├── id, courseId, title, timeLimitMinutes, passingScore
├── isRandomized, maxAttempts
└── questions[]

Question
├── id, quizId, type, text
├── order, points
└── options[] / correctAnswer

Enrollment
├── id, userId, courseId, scheduleId
├── status, paymentStatus, enrolledAt
└── progress[]

LessonProgress
├── id, enrollmentId, lessonId, watchedSeconds, completed

Certificate
├── id, userId, courseId, uniqueCode
├── issuedAt, qrCode
└── verifyUrl

Order
├── id, userId, totalAmount, discountAmount
├── status: PENDING|PAID|REFUNDED|CANCELLED
├── qpayInvoiceId, couponId
└── items[]

OrderItem
├── id, orderId, itemType: COURSE|PRODUCT
├── itemId, priceAtTime

Product
├── id, title, type, price, description
├── coverImage, downloadUrl, isDigital
└── stock

Coupon
├── id, code, type, discountValue, discountType: PERCENT|FIXED
├── minGroupSize (group discount), maxUsageCount
├── expiresAt, usedCount

Quote
├── id, type: CORPORATE|CONSULTING
├── organizationName, contactEmail, contactPhone
├── employeeCount, courseId, message
├── status, quotedPrice, sentAt

News
├── id, title, content, publishedAt, status
└── slug

Subscriber
├── id, email, isActive, subscribedAt
```

---

## 12. API Endpoints Summary

```
AUTH
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout

COURSES
GET    /api/courses                     # List (filter: free/paid)
GET    /api/courses/:id                 # Detail
POST   /api/courses                     # Admin: create
PUT    /api/courses/:id                 # Admin: update

ENROLLMENT
POST   /api/enrollments                 # Enroll (triggers Qpay if paid)
GET    /api/enrollments/mine            # My enrollments

VIDEO/PROGRESS
POST   /api/progress                    # Update watch progress

QUIZZES
GET    /api/quiz/:id                    # Quiz with questions
POST   /api/quiz/:id/submit             # Submit answers → result
GET    /api/quiz/:id/result/:attemptId  # Get result

CERTIFICATE
GET    /api/certificates/mine           # My certificates
GET    /api/verify/:code                # Public verification

PAYMENTS
POST   /api/qpay/create-invoice         # Create Qpay invoice
POST   /api/qpay/webhook                # Qpay callback
GET    /api/orders/mine                 # My orders

PRODUCTS
GET    /api/products                    # List products
POST   /api/products/:id/buy             # Add to order

QUOTES
POST   /api/quotes/corporate            # Submit corporate quote request
POST   /api/quotes/consulting           # Submit consulting request
GET    /api/quotes                      # Admin: list all

NEWS
GET    /api/news                        # List published news
POST   /api/news                        # Admin: create
POST   /api/news/:id/publish            # Admin: publish → trigger emails

SUBSCRIBERS
POST   /api/subscribe                   # Subscribe
GET    /api/verify/:code                # Unsubscribe link

COUPONS
POST   /api/coupons/validate            # Validate coupon code
```

---

## 13. Email Templates

| ID | Trigger | Template |
|----|---------|----------|
| WELCOME | Бүртгэл | Нэртэй正视 greeting, dashboard линк |
| PAYMENT_CONFIRMED | Qpay webhook | Захиалгын дэлгэрэнгүй, гарын авлага |
| ENROLLMENT_CONFIRMED | Төлбөр амжилттай | Course линк, хуваарь |
| CERTIFICATE_ISSUED | Гэрчилгээ гарсан | Certificate PDF attachment, verify линк |
| NEWS_PUBLISHED | Шинэ мэдээ | Гарчиг, excerpt, Read more линк |
| QUOTE_RECEIVED | Quote form submitted | Admin notification |
| QUOTE_SENT | Admin үнийн санал илгээв | Байгууллагад үнийн санал |

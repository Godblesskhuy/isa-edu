import { Role, CourseLevel, OrderStatus } from "@prisma/client";

// Re-export Prisma types
export type { Role, CourseLevel, OrderStatus };

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface CourseWithModules {
  id: string;
  slug: string;
  title: string;
  description: string;
  isoStandard: string;
  level: CourseLevel;
  price: number;
  isPaid: boolean;
  duration: string;
  imageUrl?: string | null;
  featured: boolean;
  active: boolean;
  modules: ModuleWithLessons[];
}

export interface ModuleWithLessons {
  id: string;
  title: string;
  orderIndex: number;
  lessons: {
    id: string;
    title: string;
    duration: number;
    orderIndex: number;
    isFree: boolean;
    quiz?: { id: string } | null;
  }[];
}

export interface LessonWithProgress {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
  orderIndex: number;
  isFree: boolean;
  completed: boolean;
  watchedSeconds: number;
  quiz?: {
    id: string;
    passingScore: number;
    timeLimit?: number | null;
    _count: { questions: number };
  } | null;
}

export interface QuizWithQuestions {
  id: string;
  passingScore: number;
  timeLimit?: number | null;
  questions: {
    id: string;
    text: string;
    options: string[];
    orderIndex: number;
  }[];
}

export interface CertificateData {
  id: string;
  certificateNo: string;
  courseName: string;
  userName: string;
  issuedAt: Date;
  verified: boolean;
}

export interface CheckoutItem {
  courseId: string;
  title: string;
  price: number;
  isoStandard: string;
}

export interface CouponValidationResult {
  valid: boolean;
  discountType?: "PERCENT" | "FIXED";
  discountValue?: number;
  message?: string;
  newTotal?: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

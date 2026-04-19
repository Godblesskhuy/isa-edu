import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { sendEmail } from "@/lib/resend";
import { NewPostEmail } from "@/emails/NewPostEmail";

const createSchema = z.object({
  title: z.string().min(1, "Гарчиг оруулна уу."),
  slug: z.string().min(1, "Slug оруулна уу."),
  excerpt: z.string().min(1, "Түүвэр оруулна уу."),
  content: z.string().min(1, "Агуулга оруулна уу."),
  category: z.string().min(1, "Ангилал оруулна уу."),
  author: z.string().min(1, "Зохиогч оруулна уу."),
  readTime: z.number().min(1).default(5),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  coverImage: z.string().optional(),
});

async function sendNewPostEmails(post: {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: number;
}) {

  const subscribers = await prisma.subscriber.findMany({
    where: { subscribed: true },
    select: { email: true },
  });

  console.log(`📧 Emailing ${subscribers.length} subscribers about new post: ${post.title}`);

  for (const sub of subscribers) {
    try {
      await sendEmail({
        to: sub.email,
        subject: `🆕 ${post.category} — ${post.title}`,
        react: NewPostEmail(post),
      });
      // Rate limit: 1 email per second
      await new Promise((r) => setTimeout(r, 1000));
    } catch (err) {
      console.error(`❌ Failed to send to ${sub.email}:`, err);
    }
  }
}

export async function GET() {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true,
        author: true,
        readTime: true,
        featured: true,
        coverImage: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    console.error("Blog GET error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Нэвтрэх шаардлагатай." }, { status: 401 });
    }
    const role = (session.user as any).role;
    if (role !== "ADMIN" && role !== "INSTRUCTOR") {
      return NextResponse.json({ error: "Эрх байхгүй." }, { status: 403 });
    }

    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
    }

    const { title, slug, excerpt, content, category, author, readTime, featured, published, coverImage } = parsed.data;

    // Check slug uniqueness
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "Энэ slug аль хэдийн оршиж байна." }, { status: 400 });
    }

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        category,
        author,
        readTime,
        featured,
        published,
        coverImage: coverImage || null,
      },
    });

    // Auto-send emails if published
    if (published) {
      // Fire and forget — don't block the response
      sendNewPostEmails({ title, slug, excerpt, category, author, readTime }).catch(
        console.error
      );
    }

    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error) {
    console.error("Blog POST error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

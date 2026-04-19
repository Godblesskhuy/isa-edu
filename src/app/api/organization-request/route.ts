import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  companyName: z.string().min(1, "Компанийн нэр шаардлагатай."),
  contactPerson: z.string().min(1, "Холбогдох хүний нэр шаардлагатай."),
  email: z.string().email("Зөв имейл оруулна уу."),
  phone: z.string().min(1, "Утасны дугаар шаардлагатай."),
  courseInterest: z.string().min(1, "Сургалтын нэр шаардлагатай."),
  participantCount: z.number().min(1, "Оролцогчийн тоо шаардлагатай."),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const request = await prisma.organizationRequest.create({
      data: parsed.data,
    });

    return NextResponse.json({ success: true, data: request }, { status: 201 });
  } catch (error) {
    console.error("Organization request error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

export async function GET() {
  // Admin only - handled via admin middleware in production
  const requests = await prisma.organizationRequest.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ success: true, data: requests });
}

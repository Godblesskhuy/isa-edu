import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Нэр шаардлагатай."),
  email: z.string().email("Зөв имейл оруулна уу."),
  phone: z.string().optional(),
  serviceType: z.string().min(1, "Үйлчилгээний төрөл шаардлагатай."),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
    }

    const request = await prisma.consultingRequest.create({
      data: parsed.data,
    });

    return NextResponse.json({ success: true, data: request }, { status: 201 });
  } catch (error) {
    console.error("Consulting request error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

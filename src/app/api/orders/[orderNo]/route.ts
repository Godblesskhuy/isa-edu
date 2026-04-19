import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { orderNo: string } }
) {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNo: params.orderNo },
      select: { status: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Захиалга олдсонгүй." }, { status: 404 });
    }

    return NextResponse.json({ status: order.status });
  } catch (error) {
    console.error("Order status error:", error);
    return NextResponse.json({ error: "Системийн алдаа." }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const subscriber = await prisma.subscriber.findUnique({
      where: { unsubscribeToken: params.token },
    });

    if (!subscriber) {
      return NextResponse.json({ error: "Subscriber not found." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      email: subscriber.email,
    });
  } catch (error) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const { action } = await req.json();

    if (action === "unsubscribe") {
      await prisma.subscriber.update({
        where: { unsubscribeToken: params.token },
        data: { subscribed: false },
      });
      return NextResponse.json({ success: true, message: "Unsubscribed successfully." });
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

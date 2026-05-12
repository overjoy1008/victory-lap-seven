import { NextResponse } from "next/server";
import { validateHandle } from "@/lib/auth/handles";
import { getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { handle?: string };
    const validation = validateHandle(body.handle ?? "");

    if (!validation.ok) {
      return NextResponse.json(
        { available: false, message: validation.message },
        { status: 400 },
      );
    }

    const handleDoc = await getAdminDb().collection("handles").doc(validation.handle).get();

    return NextResponse.json({
      available: !handleDoc.exists,
      handle: validation.handle,
    });
  } catch (error) {
    console.error("check-id error:", error);
    return NextResponse.json(
      { available: false, message: "Failed to check ID." },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { normalizeHandle } from "@/lib/auth/handles";
import { getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { identifier?: string };
    const identifier = body.identifier?.trim() ?? "";

    if (!identifier) {
      return NextResponse.json({ message: "Enter your ID or email address." }, { status: 400 });
    }

    if (identifier.includes("@")) {
      return NextResponse.json({ email: identifier });
    }

    const handle = normalizeHandle(identifier);
    const handleDoc = await getAdminDb().collection("handles").doc(handle).get();

    if (!handleDoc.exists) {
      return NextResponse.json({ message: "No account found with that login information." }, { status: 404 });
    }

    return NextResponse.json({ email: handleDoc.get("email") });
  } catch (error) {
    console.error("resolve-login error:", error);
    return NextResponse.json(
      { message: "Could not check login information." },
      { status: 500 },
    );
  }
}

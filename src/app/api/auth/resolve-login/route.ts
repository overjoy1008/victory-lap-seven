import { NextResponse } from "next/server";
import { normalizeHandle } from "@/lib/auth/handles";
import { getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { identifier?: string };
    const identifier = body.identifier?.trim() ?? "";

    if (!identifier) {
      return NextResponse.json({ message: "ID 또는 이메일을 입력해주세요." }, { status: 400 });
    }

    if (identifier.includes("@")) {
      return NextResponse.json({ email: identifier });
    }

    const handle = normalizeHandle(identifier);
    const handleDoc = await getAdminDb().collection("handles").doc(handle).get();

    if (!handleDoc.exists) {
      return NextResponse.json({ message: "등록되지 않은 ID입니다." }, { status: 404 });
    }

    return NextResponse.json({ email: handleDoc.get("email") });
  } catch (error) {
    console.error("resolve-login error:", error);
    return NextResponse.json(
      { message: "로그인 ID 확인에 실패했습니다." },
      { status: 500 },
    );
  }
}

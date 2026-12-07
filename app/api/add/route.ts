import { NextResponse } from "next/server";

interface AddRequest {
  name?: string;
  wishlist?: string;
  w1?: string;
}

export async function POST(request: Request) {
  try {
    const body: AddRequest = await request.json();
    const name = body.name?.trim() ?? "";
    const wishlist = (body.wishlist ?? body.w1 ?? "").trim();

    if (!name || !wishlist) {
      return NextResponse.json(
        { error: "Name and wishlist are required." },
        { status: 400 }
      );
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      return NextResponse.json(
        { error: "GOOGLE_SCRIPT_URL is not configured." },
        { status: 500 }
      );
    }

    const sheet = process.env.GOOGLE_SHEET_NAME?.trim() || "KCU DPG";

    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "add", sheet, name, wishlist }),
    });

    const data = await res.json();
    if (!data.success) {
      return NextResponse.json(
        { error: data.error || "Failed to save data" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json(
      { error: "Server error", detail: error.message },
      { status: 500 }
    );
  }
}
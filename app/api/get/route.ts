import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name }: { name?: string } = await request.json();
    const targetName = name?.trim() ?? "";

    if (!targetName) {
      return NextResponse.json(
        { error: "Name is required." },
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
      body: JSON.stringify({ action: "get", sheet, name: targetName }),
    });

    const data = await res.json();

    if (data.error === "Name not found.") {
      return NextResponse.json(
        { error: "Name not found." },
        { status: 404 }
      );
    }

    if (data.error) {
      return NextResponse.json(
        { error: "Server error", detail: data.detail || data.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      name: data.name,
      wishlist: data.wishlist ?? "",
    });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json(
      { error: "Server error", detail: error.message },
      { status: 500 }
    );
  }
}
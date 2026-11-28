// app/api/add/route.ts
import { google } from "googleapis";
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

    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_EMAIL!,
      key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/gm, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID!,
      range: "Sheet1!A:B",
      valueInputOption: "RAW",
      requestBody: {
        values: [[name, wishlist]],
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json(
      { error: "Server error", detail: error.message },
      { status: 500 }
    );
  }
}

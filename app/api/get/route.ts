// app/api/get/route.ts
import { google } from "googleapis";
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

    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/gm, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID!,
      range: "Sheet1!A:D",
    });

    const rows = res.data.values ?? [];

    const found = rows.find(
      (row) => row[0]?.trim().toLowerCase() === targetName.toLowerCase()
    );

    if (!found) {
      return NextResponse.json(
        { error: "Name not found." },
        { status: 404 }
      );
    }

    const hasLegacyColumns = Boolean(found[2]?.trim() || found[3]?.trim());
    if (hasLegacyColumns) {
      return NextResponse.json({
        name: found[0],
        w1: found[1],
        w2: found[2],
        w3: found[3],
      });
    }

    return NextResponse.json({
      name: found[0],
      wishlist: found[1] ?? "",
    });
  } catch (err) {
    const error = err as Error;
    return NextResponse.json(
      { error: "Server error", detail: error.message },
      { status: 500 }
    );
  }
}

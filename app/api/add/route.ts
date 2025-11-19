// app/api/add/route.ts
import { google } from "googleapis";
import { NextResponse } from "next/server";

interface AddRequest {
  name: string;
  w1: string;
  w2: string;
  w3: string;
}

export async function POST(request: Request) {
  try {
    const body: AddRequest = await request.json();

    // Validasi input
    if (!body.name || !body.w1 || !body.w2 || !body.w3) {
      return NextResponse.json(
        { error: "Semua field harus diisi." },
        { status: 400 }
      );
    }

    // Auth ke Google Sheets
    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_SERVICE_EMAIL!,
      key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/gm, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // Append ke Sheet1 kolom A:D
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID!,
      range: "Sheet1!A:D",
      valueInputOption: "RAW",
      requestBody: {
        values: [[body.name, body.w1, body.w2, body.w3]],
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

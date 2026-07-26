import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const GOOGLE_SCRIPT_URL =
      process.env.GOOGLE_SCRIPT_URL ||
      'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';

    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      return NextResponse.json({ ok: true });
    }

    const errorText = await res.text();
    return NextResponse.json(
      { ok: false, error: errorText },
      { status: res.status }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: 'Network error' },
      { status: 500 }
    );
  }
}
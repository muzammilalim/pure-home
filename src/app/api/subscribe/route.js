import { NextResponse } from "next/server";
import { getSupabaseServer, isSupabaseConfigured } from "@/lib/supabase-server";

// Newsletter signup. Writes to the subscribers table when Supabase is
// configured (public insert is allowed by RLS). Without Supabase it
// accepts the address and reports that signups are not stored yet.
export async function POST(req) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body?.email || "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured) {
    return NextResponse.json({
      ok: true,
      stored: false,
      message:
        "Thanks for subscribing. Signups are not stored yet because the newsletter database is not connected.",
    });
  }

  const supabase = getSupabaseServer();
  const { error } = await supabase
    .from("subscribers")
    .insert({ email });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({
        ok: true,
        stored: true,
        message: "You are already subscribed. Welcome back.",
      });
    }
    return NextResponse.json(
      {
        error: "Something went wrong. Please try again.",
        debug: {
          code: error.code || null,
          message: error.message || null,
          details: error.details || null,
          hint: error.hint || null,
        },
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, stored: true });
}

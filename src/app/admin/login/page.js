"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!isSupabaseConfigured) {
      setError(
        "Supabase is not connected yet. Add the two env vars in Vercel, then try again."
      );
      return;
    }
    setBusy(true);
    const supabase = getSupabaseBrowser();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setBusy(false);
    if (error) {
      setError("Login failed. Please check your email and password.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="wrap admin-wrap">
      <div className="sec-head">
        <h2>Admin login</h2>
        <p>Sign in with the admin account created in Supabase Auth.</p>
      </div>
      {!isSupabaseConfigured && (
        <div className="notice">
          Supabase is not connected yet. Set NEXT_PUBLIC_SUPABASE_URL and
          NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, then redeploy. Until then
          the admin login cannot work.
        </div>
      )}
      <form className="form" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>
        {error && <p className="error-msg">{error}</p>}
        <div className="form-row">
          <button className="btn" type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
}

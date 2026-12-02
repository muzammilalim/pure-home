"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      setMsg("Please enter a valid email address.");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("You are in. Welcome to Pure Home.");
        setEmail("");
      } else {
        setMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setMsg("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="news-form" onSubmit={submit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        aria-label="Email address"
        required
      />
      <button className="btn" type="submit" disabled={busy}>
        {busy ? "Joining..." : "Subscribe free"}
      </button>
      {msg && <p className="news-msg">{msg}</p>}
    </form>
  );
}

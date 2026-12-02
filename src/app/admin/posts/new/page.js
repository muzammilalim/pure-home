"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PostForm from "@/components/PostForm";
import { getSupabaseBrowser } from "@/lib/supabase";

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(values) {
    setSaving(true);
    setError("");
    const supabase = getSupabaseBrowser();
    const { error } = await supabase.from("posts").insert(values);
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin");
  }

  return (
    <div className="wrap admin-wrap">
      <div className="sec-head">
        <h2>New post</h2>
        <p>Write a new article for Pure Home.</p>
      </div>
      <PostForm onSave={save} saving={saving} error={error} />
    </div>
  );
}

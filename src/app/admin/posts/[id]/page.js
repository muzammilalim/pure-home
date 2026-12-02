"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PostForm from "@/components/PostForm";
import { getSupabaseBrowser } from "@/lib/supabase";

export default function EditPostPage({ params }) {
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const supabase = getSupabaseBrowser();
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) {
        router.push("/admin/login");
        return;
      }
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();
      if (error || !data) {
        setError("Post not found.");
      } else {
        setPost({
          ...data,
          image: data.image_url,
          alt: data.image_alt,
          read: data.read_time,
          body: data.body,
        });
      }
      setLoading(false);
    }
    load();
  }, [params.id, router]);

  async function save(values) {
    setSaving(true);
    setError("");
    const supabase = getSupabaseBrowser();
    const { error } = await supabase
      .from("posts")
      .update(values)
      .eq("id", params.id);
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin");
  }

  if (loading) {
    return (
      <div className="wrap admin-wrap">
        <p>Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="wrap admin-wrap">
        <p className="error-msg">{error || "Post not found."}</p>
      </div>
    );
  }

  return (
    <div className="wrap admin-wrap">
      <div className="sec-head">
        <h2>Edit post</h2>
        <p>{post.title}</p>
      </div>
      <PostForm post={post} onSave={save} saving={saving} error={error} />
    </div>
  );
}

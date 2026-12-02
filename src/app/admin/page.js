"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase";

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [posts, setPosts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    async function init() {
      if (!isSupabaseConfigured) {
        setChecking(false);
        return;
      }
      const supabase = getSupabaseBrowser();
      const { data } = await supabase.auth.getSession();
      if (!data?.session) {
        router.push("/admin/login");
        return;
      }
      setUser(data.session.user);
      await loadAll(supabase);
      setChecking(false);
    }
    init();
  }, [router]);

  async function loadAll(supabase) {
    const { data: postRows, error: postErr } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (postErr) setError("Could not load posts: " + postErr.message);
    else setPosts(postRows || []);

    const { data: subRows, error: subErr } = await supabase
      .from("subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (subErr) setError("Could not load subscribers: " + subErr.message);
    else setSubscribers(subRows || []);
  }

  async function togglePublish(post) {
    const supabase = getSupabaseBrowser();
    setBusyId(post.id);
    const { error } = await supabase
      .from("posts")
      .update({ published: !post.published })
      .eq("id", post.id);
    setBusyId(null);
    if (error) setError(error.message);
    else loadAll(supabase);
  }

  async function removePost(post) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`))
      return;
    const supabase = getSupabaseBrowser();
    setBusyId(post.id);
    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    setBusyId(null);
    if (error) setError(error.message);
    else loadAll(supabase);
  }

  async function signOut() {
    const supabase = getSupabaseBrowser();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  if (checking) {
    return (
      <div className="wrap admin-wrap">
        <p>Checking your session...</p>
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="wrap admin-wrap">
        <div className="sec-head">
          <h2>Admin dashboard</h2>
        </div>
        <div className="notice">
          Supabase is not connected yet. Set NEXT_PUBLIC_SUPABASE_URL and
          NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, run supabase/schema.sql in
          the Supabase SQL Editor, then redeploy. Until then the dashboard has
          no data to manage.
        </div>
        <Link href="/admin/login" className="read-link">
          Go to login
        </Link>
      </div>
    );
  }

  const publishedCount = posts.filter((p) => p.published).length;

  return (
    <div className="wrap admin-wrap">
      <div className="sec-head">
        <h2>Admin dashboard</h2>
        <p>
          Signed in as {user?.email}. Manage posts and see newsletter
          subscribers.
        </p>
      </div>
      {error && <p className="error-msg">{error}</p>}
      <div className="stat-grid">
        <div className="stat">
          <b>{posts.length}</b>
          <span>Total posts</span>
        </div>
        <div className="stat">
          <b>{publishedCount}</b>
          <span>Published</span>
        </div>
        <div className="stat">
          <b>{posts.length - publishedCount}</b>
          <span>Drafts</span>
        </div>
        <div className="stat">
          <b>{subscribers.length}</b>
          <span>Subscribers</span>
        </div>
      </div>
      <div className="form-row" style={{ marginBottom: 18 }}>
        <Link href="/admin/posts/new" className="btn">
          New post
        </Link>
        <Link href="/" className="btn btn-ghost">
          View live site
        </Link>
        <button className="btn btn-ghost" onClick={signOut}>
          Sign out
        </button>
      </div>

      <div className="sec-head">
        <h2>Posts</h2>
      </div>
      {posts.length === 0 ? (
        <div className="empty">
          <p>No posts yet. Create your first post, or run supabase/seed.sql to load the 9 starter articles.</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Room</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link href={`/articles/${p.slug}`}>{p.title}</Link>
                </td>
                <td>{p.category}</td>
                <td>
                  <span className={`badge ${p.published ? "" : "badge-draft"}`}>
                    {p.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  {new Date(p.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td>
                  <Link
                    href={`/admin/posts/${p.id}`}
                    className="link-btn"
                  >
                    Edit
                  </Link>{" "}
                  ·{" "}
                  <button
                    className="link-btn"
                    disabled={busyId === p.id}
                    onClick={() => togglePublish(p)}
                  >
                    {p.published ? "Unpublish" : "Publish"}
                  </button>{" "}
                  ·{" "}
                  <button
                    className="link-btn danger"
                    disabled={busyId === p.id}
                    onClick={() => removePost(p)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="sec-head">
        <h2>Subscribers</h2>
      </div>
      {subscribers.length === 0 ? (
        <div className="empty">
          <p>No subscribers yet. New signups from the newsletter form will appear here.</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Signed up</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id}>
                <td>{s.email}</td>
                <td>
                  {new Date(s.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

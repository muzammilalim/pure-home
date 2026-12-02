"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { slugify } from "@/lib/articles";

const CATEGORY_OPTIONS = [
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Bathroom",
  "Balcony & Garden",
  "DIY",
  "Small Spaces",
];

export default function PostForm({ post, onSave, saving, error }) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title || "");
  const [slug, setSlug] = useState(post?.slug || "");
  const [category, setCategory] = useState(post?.category || "Living Room");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [body, setBody] = useState(
    Array.isArray(post?.body) ? post.body.join("\n\n") : post?.body || ""
  );
  const [image, setImage] = useState(post?.image || "");
  const [alt, setAlt] = useState(post?.alt || "");
  const [read, setRead] = useState(post?.read || "5 min read");
  const [published, setPublished] = useState(post?.published ?? true);

  function submit(e) {
    e.preventDefault();
    const finalSlug = slugify(slug || title);
    onSave({
      title: title.trim(),
      slug: finalSlug,
      category,
      excerpt: excerpt.trim(),
      body: body.trim(),
      image_url: image.trim(),
      image_alt: alt.trim() || title.trim(),
      read_time: read.trim() || "5 min read",
      published,
    });
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Title
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!post) setSlug(slugify(e.target.value));
          }}
          required
        />
      </label>
      <label>
        Slug (URL part, auto-filled from the title)
        <input
          value={slug}
          onChange={(e) => setSlug(slugify(e.target.value))}
          required
        />
      </label>
      <label>
        Room / category
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label>
        Short excerpt
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          style={{ minHeight: 80 }}
          required
        />
      </label>
      <label>
        Body (one paragraph per blank line)
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
      </label>
      <label>
        Image URL
        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          required
        />
      </label>
      <label>
        Image description (alt text)
        <input value={alt} onChange={(e) => setAlt(e.target.value)} />
      </label>
      <label>
        Read time
        <input value={read} onChange={(e) => setRead(e.target.value)} />
      </label>
      <label className="check-row">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        Published (visible on the public site)
      </label>
      {error && <p className="error-msg">{error}</p>}
      <div className="form-row">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? "Saving..." : post ? "Save changes" : "Create post"}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => router.push("/admin")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

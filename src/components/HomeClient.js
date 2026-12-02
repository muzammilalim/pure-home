"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { categorySlug } from "@/lib/articles";

export default function HomeClient({ articles }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");

  const categories = useMemo(() => {
    const seen = new Set();
    articles.forEach((a) => seen.add(a.category));
    return ["All", ...seen];
  }, [articles]);

  const filtered = articles.filter((a) => {
    const okCat = cat === "All" || a.category === cat;
    const q = query.trim().toLowerCase();
    const okQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return okCat && okQuery;
  });

  return (
    <>
      <div className="search-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, try kitchen"
          aria-label="Search articles"
        />
      </div>
      <div className="chip-row">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip-btn ${cat === c ? "active" : ""}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="empty">
          <p>
            No articles match that search. Try a room name like kitchen, or
            clear the filter above.
          </p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      )}
      <div className="sec-head" id="rooms">
        <h2>Explore by room</h2>
        <p>
          Start with the room that bothers you most. Each collection groups
          the Pure Home guides for that one space.
        </p>
      </div>
      <div className="rooms-grid">
        {categories
          .filter((c) => c !== "All")
          .map((c) => {
            const count = articles.filter((a) => a.category === c).length;
            return (
              <Link
                key={c}
                className="room-tile"
                href={`/rooms/${categorySlug(c)}`}
              >
                <b>{c}</b>
                <span>
                  {count} {count === 1 ? "guide" : "guides"}
                </span>
              </Link>
            );
          })}
      </div>
    </>
  );
}

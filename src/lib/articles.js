// Data layer for articles.
// When Supabase env vars are set, reads live from the posts table.
// When they are missing, serves the 9 seed articles so the site never breaks.
import { getSupabaseServer, isSupabaseConfigured } from "./supabase-server";
import { SEED_ARTICLES } from "./seed";

function rowToArticle(row) {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    excerpt: row.excerpt,
    image: row.image_url,
    alt: row.image_alt || row.title,
    read: row.read_time,
    date: new Date(row.created_at).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    body:
      typeof row.body === "string"
        ? row.body.split(/\n\s*\n/).filter(Boolean)
        : [],
    published: row.published,
  };
}

function sortByDateDesc(list) {
  return [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function getPublishedArticles() {
  if (!isSupabaseConfigured) return sortByDateDesc(SEED_ARTICLES);
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return sortByDateDesc(SEED_ARTICLES);
    return data.map(rowToArticle);
  } catch {
    return sortByDateDesc(SEED_ARTICLES);
  }
}

export async function getArticleBySlug(slug) {
  if (!isSupabaseConfigured) {
    return SEED_ARTICLES.find((a) => a.slug === slug) || null;
  }
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (error || !data) {
      return SEED_ARTICLES.find((a) => a.slug === slug) || null;
    }
    return rowToArticle(data);
  } catch {
    return SEED_ARTICLES.find((a) => a.slug === slug) || null;
  }
}

export async function getArticlesByCategory(category) {
  const all = await getPublishedArticles();
  return all.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase()
  );
}

export function getAllCategories(articles) {
  const counts = {};
  articles.forEach((a) => {
    counts[a.category] = (counts[a.category] || 0) + 1;
  });
  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categorySlug(category) {
  return slugify(category);
}

export function categoryFromSlug(slug, articles) {
  const found = articles.find((a) => slugify(a.category) === slug);
  return found ? found.category : null;
}

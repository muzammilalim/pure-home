import { notFound } from "next/navigation";
import {
  getPublishedArticles,
  categoryFromSlug,
} from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const articles = await getPublishedArticles();
  const category = categoryFromSlug(params.category, articles);
  if (!category) return { title: "Room not found: Pure Home" };
  return {
    title: `${category} ideas: Pure Home`,
    description: `Pure Home guides for the ${category.toLowerCase()} room: decor, DIY and small-space ideas for real homes.`,
  };
}

export default async function CategoryPage({ params }) {
  const articles = await getPublishedArticles();
  const category = categoryFromSlug(params.category, articles);
  if (!category) notFound();

  const list = articles.filter((a) => a.category === category);

  return (
    <div className="wrap">
      <div className="sec-head">
        <h2>{category}</h2>
        <p>
          {list.length} {list.length === 1 ? "guide" : "guides"} for the{" "}
          {category.toLowerCase()} room, written for real budgets and rented
          homes.
        </p>
      </div>
      <div className="grid">
        {list.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </div>
  );
}

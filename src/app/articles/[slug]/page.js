import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedArticles,
  getArticleBySlug,
} from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return { title: "Article not found: Pure Home" };
  return {
    title: `${article.title}: Pure Home`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const all = await getPublishedArticles();
  const related = all
    .filter((a) => a.slug !== article.slug)
    .filter(
      (a) =>
        a.category === article.category ||
        a.category === "Living Room" ||
        a.category === "Small Spaces"
    )
    .slice(0, 3);

  return (
    <div className="wrap">
      <div className="article-hero">
        <Image
          src={article.image}
          alt={article.alt}
          width={1200}
          height={600}
          priority
        />
      </div>
      <article className="article-body">
        <p className="cat">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="article-meta">
          {article.date} · {article.read}
        </p>
        {article.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        <p>
          <Link href="/" className="read-link">
            Back to all articles
          </Link>
        </p>
      </article>
      {related.length > 0 && (
        <section className="related">
          <div className="sec-head">
            <h2>Keep reading</h2>
          </div>
          <div className="grid">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({ article }) {
  return (
    <article className="card">
      <Link href={`/articles/${article.slug}`} className="card-img">
        <Image
          src={article.image}
          alt={article.alt}
          width={800}
          height={600}
          loading="lazy"
        />
      </Link>
      <div className="card-body">
        <p className="cat">{article.category}</p>
        <h3>
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <div className="card-foot">
          <span>
            {article.date} · {article.read}
          </span>
          <Link href={`/articles/${article.slug}`} className="read-link">
            Read article
          </Link>
        </div>
      </div>
    </article>
  );
}

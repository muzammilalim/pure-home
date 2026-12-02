import Image from "next/image";
import Link from "next/link";
import {
  getPublishedArticles,
  getAllCategories,
  categorySlug,
} from "@/lib/articles";
import HomeClient from "@/components/HomeClient";
import NewsletterForm from "@/components/NewsletterForm";

const REFRESH_STEPS = [
  "Open every curtain and let the daylight in first.",
  "Fluff the cushions and fold the throw, it takes 60 seconds.",
  "Clear one surface completely, the coffee table or the kitchen counter.",
  "Water the plants and wipe one dusty leaf.",
  "Light a candle or switch on the warm lamp, not the big ceiling light.",
  "Put three things back where they belong, then stop. Done.",
];

export const dynamic = "force-dynamic";

export default async function Home() {
  const articles = await getPublishedArticles();
  const featured = articles[0];
  const trending = articles.slice(1, 5);
  const categories = getAllCategories(articles);

  return (
    <div className="wrap">
      <section className="hero">
        {featured && (
          <Link href={`/articles/${featured.slug}`} className="feature">
            <Image
              src={featured.image}
              alt={featured.alt}
              width={1200}
              height={800}
              priority
            />
            <span className="feature-shade" />
            <span className="feature-text">
              <span className="cat">{featured.category}</span>
              <h1>{featured.title}</h1>
              <p>{featured.excerpt}</p>
              <span className="feature-meta">
                {featured.date} · {featured.read}
              </span>
            </span>
          </Link>
        )}
        <div className="side-stack">
          <div className="welcome">
            <h2>Welcome to Pure Home</h2>
            <p>
              A home blog for real homes, not showrooms. Small budgets, rented
              flats, family houses, one idea at a time, tested in rooms people
              actually live in.
            </p>
          </div>
          <div className="trending">
            <h2>Trending this week</h2>
            {trending.map((a, i) => (
              <Link
                key={a.slug}
                href={`/articles/${a.slug}`}
                className="trend-item"
              >
                <span className="trend-num">{i + 1}</span>
                <span>
                  <b>{a.title}</b>
                  <span>
                    {a.category} · {a.read}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="sec-head">
        <h2>Latest from the blog</h2>
        <p>
          Practical guides for every room, written for real budgets and rented
          homes. Search or filter by room to find your next project.
        </p>
      </div>

      <HomeClient articles={articles} />

      <div className="two-col">
        <div className="panel">
          <h2>The 15-minute home refresh</h2>
          <p>
            A tiny reset that makes the whole house feel different, no
            shopping needed.
          </p>
          <ul className="tick-list">
            {REFRESH_STEPS.map((step) => (
              <li key={step}>
                <span className="tick">✓</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel newsletter" id="newsletter">
          <h2>One cosy idea, every Sunday</h2>
          <p>
            Join the Pure Home letter: one room idea, one DIY, and the
            week&apos;s most-saved reader home. No spam, unsubscribe anytime.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="about-strip">
        <Image
          src={articles[0]?.image || "/favicon.ico"}
          alt="A cozy Pure Home living room"
          width={110}
          height={110}
          className="about-avatar"
        />
        <div>
          <h2>Homes that feel like you, not like a catalogue</h2>
          <p>
            Pure Home is a home and living blog in the spirit of MyFairyHomes:
            fairy-tale warmth, but for everyday budgets. We write about decor,
            interiors, DIY, organising and small-space living, always starting
            from the home you already have.{" "}
            <Link href="/about" className="read-link">
              More about Pure Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

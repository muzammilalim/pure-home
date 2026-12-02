import Link from "next/link";

export const metadata = {
  title: "About Pure Home",
  description:
    "Pure Home is a home and living blog for real homes, not showrooms. Decor, interiors, DIY, organising and small-space living, starting from the home you already have.",
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <div className="sec-head">
        <h2>About Pure Home</h2>
        <p>
          Homes that feel like you, not like a catalogue.
        </p>
      </div>
      <article className="article-body">
        <p>
          Pure Home is a home and living blog in the spirit of MyFairyHomes:
          fairy-tale warmth, but for everyday budgets. We write about decor,
          interiors, DIY, organising and small-space living, always starting
          from the home you already have.
        </p>
        <p>
          No showroom budgets, no full renovations, no before and after that
          needs a contractor. Just one idea at a time, tested in rooms people
          actually live in: a rented flat, a family house, a small kitchen, a
          balcony that fits two chairs and a dozen pots.
        </p>
        <p>
          The rules here are simple. Start with what you own. Spend little,
          layer texture and light, and let plants do the heavy lifting. If an
          idea needs a drill and a weekend, we say so. If it needs ten
          minutes and a candle, we say that too.
        </p>
        <p>
          Every Sunday, the Pure Home letter brings one room idea, one DIY,
          and the week&apos;s most-saved reader home. Join from the homepage
          and we will see you in the next room.
        </p>
        <p>
          <Link href="/" className="read-link">
            Back to the latest articles
          </Link>
        </p>
      </article>
    </div>
  );
}

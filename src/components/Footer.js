import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-grid">
        <div>
          <p className="foot-brand">Pure Home</p>
          <p>Cozy decor, interiors and DIY, for real homes.</p>
          <p className="foot-small">Inspired by myfairyhomes.com</p>
        </div>
        <div className="foot-links">
          <Link href="/">Latest</Link>
          <Link href="/#rooms">Rooms</Link>
          <Link href="/about">About</Link>
          <Link href="/#newsletter">Newsletter</Link>
        </div>
      </div>
    </footer>
  );
}

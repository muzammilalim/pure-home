import Link from "next/link";

export default function Header() {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">P</span>
          <span>
            Pure <em>Home</em>
          </span>
        </Link>
        <nav className="main">
          <Link href="/">Latest</Link>
          <Link href="/about">About</Link>
          <Link href="/#rooms">Rooms</Link>
          <Link href="/#newsletter">Newsletter</Link>
          <Link href="/admin" className="admin-link">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

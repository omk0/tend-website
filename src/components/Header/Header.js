import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">tend</div>

      <nav className="nav">
        <a>Leistungen</a>
        <a>Webtools</a>
        <a>Insights</a>
        <a>Unternehmen</a>
        <a>Kontakt</a>
      </nav>

      <div className="lang">en</div>
    </header>
  );
}

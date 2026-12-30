import Link from "next/link";

const links = [
  ["/", "Entdecken"],
  ["/akademi", "Lernakademie"],
  ["/tarih", "Geschichtsatlas"],
  ["/dualar", "Wissensbibliothek"],
  ["/seyahat", "Reiseplanung"],
  ["/hesap", "Mein Konto"],
];

export function Shell({ children, active = "Entdecken" }: { children: React.ReactNode; active?: string }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><b>✧</b><div><strong>ZAYORA</strong><small>CULTURE · HISTORY · TRAVEL</small></div></div>
        <nav>{links.map(([href, label]) => <Link className={active === label ? "active" : ""} href={href} key={href}>{label}</Link>)}</nav>
        <div className="side-note">Die Welt entdecken. Ihre Geschichten verstehen.</div>
      </aside>
      <main>
        <header className="topbar">ZAYORA　/　{active}<span>Kultur · Geschichte · Reisen</span></header>
        {children}
        <footer>ZAYORA · Kultur erleben. Geschichte verstehen. Die Welt entdecken.</footer>
      </main>
    </div>
  );
}
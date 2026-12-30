import Link from "next/link";
import { Shell } from "@/components/shell";
import { modules, timeline } from "@/lib/content";

const destinations = [
  { region: "SPANIEN", name: "Andalusien", detail: "Alhambra, Córdoba und das kulturelle Erbe von al-Andalus.", tag: "Architektur · Wissenschaft · Geschichte" },
  { region: "BOSNIEN UND HERZEGOWINA", name: "Bosnien", detail: "Sarajevo, Mostar und osmanisch geprägte Kulturgeschichte.", tag: "Städte · Traditionen · Kulturerbe" },
  { region: "SAUDI-ARABIEN", name: "Mekka & Medina", detail: "Zentrale Orte der islamischen Geschichte und Pilgerreise.", tag: "Geschichte · Religion · Pilgerreise" },
  { region: "JERUSALEM", name: "Kudüs", detail: "Eine Stadt mit vielschichtiger religiöser und historischer Bedeutung.", tag: "Altstadt · Religion · Geschichte" },
  { region: "USBEKISTAN", name: "Buhara", detail: "Gelehrsamkeit, Seidenstraße und beeindruckende Baukunst.", tag: "Gelehrte · Seidenstraße · Architektur" },
];

export default function Home() {
  return <Shell><div className="content">
    <section className="hero">
      <small>CULTURE · HISTORY · TRAVEL</small>
      <h1>Die Welt entdecken.<br />Ihre Geschichten verstehen.</h1>
      <p>Entdecke historische Orte, religiöse und kulturelle Traditionen sowie besondere Reiseziele. Lerne Hintergründe kennen und finde lokale Reiseleiter und authentische Touren.</p>
      <Link className="btn" href="/tarih">Geschichte entdecken ↗</Link>
    </section>
    <div className="stats">
      <article><small>Startregionen</small><h2>{destinations.length}</h2><small>Fünf Kulturregionen</small></article>
      <article><small>Lernmodule</small><h2>{modules.length}</h2><small>Wissen und Hintergründe</small></article>
      <article><small>Geschichtsstationen</small><h2>{timeline.length}</h2><small>Chronologischer Überblick</small></article>
    </div>
    <h2 className="section-title">Kulturregionen entdecken</h2>
    <div className="grid">{destinations.map((destination) => <article className="card" key={destination.name}>
      <small>{destination.region}</small><h3>{destination.name}</h3><p>{destination.detail}</p><b>{destination.tag}</b>
    </article>)}</div>
    <h2 className="section-title">Mehr als ein Reiseführer</h2>
    <div className="grid">
      <article className="card"><small>GESCHICHTE & KULTUR</small><h3>Orte wirklich verstehen</h3><p>Historische Ereignisse, religiöse Bedeutung, Architektur und kulturelle Zusammenhänge verständlich entdecken.</p><Link href="/tarih">Zum Geschichtsatlas ↗</Link></article>
      <article className="card"><small>DIGITALER GUIDE</small><h3>Geschichten vor Ort erleben</h3><p>Perspektivisch mit Fotos, Audioguides, Karten und mehrsprachigen Erklärungen direkt am historischen Ort.</p><span>In Entwicklung</span></article>
      <article className="card"><small>REISEVERMITTLUNG</small><h3>Mit lokalen Experten reisen</h3><p>Perspektivisch geprüfte Reiseleiter, lokale Anbieter und thematische Touren entdecken und anfragen.</p><span>In Entwicklung</span></article>
    </div>
    <h2 className="section-title">Wissen vertiefen</h2>
    <div className="grid">{modules.slice(0, 3).map((module) => <Link className="card" href={"/akademi/" + module.slug} key={module.slug}>
      <small>{module.kind}</small><h3>{module.title}</h3><p>{module.description}</p><b>Modul entdecken ↗</b>
    </Link>)}</div>
    <h2 className="section-title">Historische Zeitreise</h2>
    <div className="panel">{timeline.map((item) => <p key={item.title}><b>{item.year} · {item.title}</b><br />{item.text}</p>)}</div>
    <p className="side-note">Die Inhalte werden schrittweise erweitert und redaktionell geprüft.</p>
  </div></Shell>;
}
# HAREMEYN 360°

**Eine digitale Lern- und Wissensplattform rund um die Heiligen Stätten von Mekka und Medina.**

HAREMEYN 360° verbindet strukturiertes Lernen, religiöse Praxis und historische Einordnung. Die Plattform ist auf Türkisch ausgerichtet und behandelt die Kaaba, die beiden Harameyn, Hadsch und Umra sowie die islamische Geschichte.

> **Projektstatus:** Aktive Entwicklungsbasis (MVP-Fundament). Datenmodell, erste Lese-APIs und Lernkatalog sind angelegt. Authentifizierung, rollenbasierte Schreibzugriffe und ein redaktionelles CMS sind noch nicht implementiert.

## Inhaltsverzeichnis

- [Produktziel](#produktziel)
- [Funktionsumfang](#funktionsumfang)
- [Technologie-Stack](#technologie-stack)
- [Architektur und Projektstruktur](#architektur-und-projektstruktur)
- [Voraussetzungen](#voraussetzungen)
- [Lokale Entwicklung](#lokale-entwicklung)
- [Datenbank und Seed-Daten](#datenbank-und-seed-daten)
- [API-Referenz](#api-referenz)
- [Umgebungsvariablen](#umgebungsvariablen)
- [Qualitätssicherung](#qualitätssicherung)
- [Deployment auf Vercel](#deployment-auf-vercel)
- [Sicherheit und Datenschutz](#sicherheit-und-datenschutz)
- [Redaktionelle Qualität](#redaktionelle-qualität)
- [Roadmap](#roadmap)
- [Mitwirkung](#mitwirkung)
- [Lizenz](#lizenz)

## Produktziel

HAREMEYN 360° soll Wissen und Vorbereitung an einem zentralen Ort bündeln:

- **Mekka und die Kaaba:** Geschichte, Bedeutung und Orientierung.
- **Medina:** Prophetenmoschee, historische Orte und Entwicklung der Stadt.
- **Hadsch und Umra:** Vorbereitung, Abläufe, praktische Hinweise und Duas.
- **Islamische Geschichte:** Von den Anfängen über die frühen Kalifate und Dynastien bis in die osmanische und moderne Zeit.
- **Lernakademie:** Themenbasierte Module und Lektionen mit nachvollziehbarer Lernstruktur.

Die Anwendung ist als erweiterbare Full-Stack-Plattform konzipiert. Inhalte sollen langfristig redaktionell gepflegt und Lernfortschritte nutzerbezogen gespeichert werden können.

## Funktionsumfang

### Bereits angelegt

- Next.js App Router mit responsivem Anwendungsgerüst.
- Akademie-Seite mit durchsuchbarem und kategorisierbarem Lernkatalog.
- Prisma-Datenmodell für Benutzer, Rollen, Kurse, Lektionen, Fortschritt, Lesezeichen, Duas und historische Ereignisse.
- Lese-API-Routen für Lernmodule, Duas und historische Ereignisse.
- Health-Endpunkt mit Datenbankstatus.
- Statische Fallback-Inhalte für die Katalog-APIs, wenn keine Datenbankverbindung konfiguriert ist.
- SEO-Grundlagen über Metadaten, Sitemap und robots.txt.
- Sicherheitsbezogene HTTP-Header.
- GitHub-Actions-Workflow für TypeScript-Prüfung und Build.

### Noch nicht produktionsreif

- Benutzerregistrierung und Anmeldung.
- Serverseitige Autorisierung und geschützte Schreib-APIs.
- Persistente, benutzerspezifische Lernfortschritte.
- Admin-/Redaktions-CMS.
- Umfassende automatisierte Tests und redaktioneller Freigabeprozess.

Diese Punkte sind bewusst als nächste Ausbaustufen ausgewiesen und dürfen nicht als bereits verfügbare Features verstanden werden.

## Technologie-Stack

| Bereich | Technologie |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19 |
| Sprache | TypeScript |
| Datenbank | PostgreSQL |
| ORM | Prisma 6 |
| Validierung | Zod |
| Icons | Lucide React |
| CI | GitHub Actions |
| Hosting-Ziel | Vercel |

## Architektur und Projektstruktur

~~~text
haremeyn360/
├── app/
│   ├── api/
│   │   ├── health/route.ts
│   │   ├── learning-modules/route.ts
│   │   ├── duas/route.ts
│   │   └── history/route.ts
│   ├── akademi/page.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   └── module-explorer.tsx
├── lib/
│   ├── prisma.ts
│   └── validators.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── .github/
│   └── workflows/ci.yml
├── .env.example
├── next.config.ts
├── package.json
└── README.md
~~~

Die Struktur bildet die aktuell bekannte Anwendungsbasis ab. Weitere Seiten und Module können nach Domänen ergänzt werden, beispielsweise haremeyn, umrah, geschichte, bibliothek und admin.

## Voraussetzungen

- Node.js (empfohlen: aktuelle LTS-Version)
- npm
- PostgreSQL für datenbankgestützte Funktionen
- Git und ein GitHub-Konto

## Lokale Entwicklung

Repository klonen und Abhängigkeiten installieren:

~~~bash
git clone https://github.com/enesdoudouzi-sys/haremeyn360.git
cd haremeyn360
npm install
~~~

Lokale Umgebungsdatei anlegen:

~~~bash
cp .env.example .env
~~~

Anschließend bei Bedarf die Werte in .env eintragen. Prisma Client generieren und Entwicklungsserver starten:

~~~bash
npm run db:generate
npm run dev
~~~

Die Anwendung ist anschließend standardmäßig unter http://localhost:3000 erreichbar.

## Datenbank und Seed-Daten

Die Datenbankstruktur ist in prisma/schema.prisma definiert. Sie enthält aktuell folgende Kernmodelle:

- User und UserRole
- Course und Lesson
- Progress und Bookmark
- Dua
- HistoricalEvent

Nach Konfiguration einer PostgreSQL-Datenbank:

~~~bash
npm run db:generate
npm run db:push
npm run db:seed
~~~

**Hinweis:** db:push synchronisiert das Prisma-Schema direkt mit der Datenbank. Für einen produktiven Betrieb sollte vor dem ersten Live-Datenbestand ein kontrollierter Prisma-Migrationsprozess eingerichtet und verbindlich verwendet werden. Seed-Daten sind Ausgangsinhalte und kein Ersatz für redaktionell geprüfte Inhalte.

## API-Referenz

Alle derzeit dokumentierten Endpunkte sind lesend, sofern nicht anders angegeben.

| Methode | Endpunkt | Zweck |
| --- | --- | --- |
| GET | /api/health | Anwendungs- und Datenbankstatus |
| GET | /api/learning-modules | Lernmodule abrufen |
| GET | /api/learning-modules?category=TARİH | Lernmodule nach Kategorie filtern |
| GET | /api/duas | Duas abrufen |
| GET | /api/history | Historische Ereignisse abrufen |

Wenn keine Datenbankverbindung konfiguriert ist, liefern die Katalog-Routen die vorhandenen statischen Starter-Inhalte. Der Health-Endpunkt kann in diesem Fall einen eingeschränkten bzw. nicht verfügbaren Datenbankstatus melden.

## Umgebungsvariablen

Die Vorlage liegt in .env.example.

| Variable | Zweck |
| --- | --- |
| DATABASE_URL | PostgreSQL-Verbindungszeichenfolge |
| AUTH_SECRET | Reserviert für die spätere Authentifizierung; vor Aktivierung mit einem starken, zufälligen Secret belegen |
| NEXT_PUBLIC_APP_URL | Öffentliche Basis-URL der Anwendung, z. B. lokal oder produktiv |

Beispiel für die lokale Konfiguration:

~~~dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
AUTH_SECRET="replace-with-a-long-random-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
~~~

Keine echten Zugangsdaten, Tokens oder Secrets committen. Die Beispieldatei enthält ausschließlich Platzhalter.

## Qualitätssicherung

Vor einem Pull Request bzw. einer Veröffentlichung sollten mindestens folgende Prüfungen ausgeführt werden:

~~~bash
npm run db:generate
npm run typecheck
npm run lint
npm run build
~~~

Der GitHub-Actions-Workflow ist unter .github/workflows/ci.yml hinterlegt. Ein vorhandener Workflow ist kein Nachweis für einen erfolgreichen Lauf: Der tatsächliche Status muss in GitHub Actions geprüft werden.

## Deployment auf Vercel

1. Repository enesdoudouzi-sys/haremeyn360 in Vercel importieren.
2. Framework-Preset **Next.js** und Root Directory ./ verwenden.
3. Build Command: npm run build.
4. Install Command: npm install.
5. Produktionswerte für DATABASE_URL, AUTH_SECRET und NEXT_PUBLIC_APP_URL in den Vercel Environment Variables hinterlegen.
6. Deployment auslösen und Build-Logs prüfen.
7. Datenbankschema und Seed-Daten kontrolliert aus einer sicheren Umgebung bereitstellen.

Eine erfolgreiche GitHub-Änderung bedeutet nicht automatisch, dass ein Vercel-Projekt bereits verbunden oder deployed ist. Deployment-Status und öffentliche URL müssen in Vercel separat verifiziert werden.

## Sicherheit und Datenschutz

- Secrets gehören ausschließlich in lokale Umgebungsdateien oder den Secret-/Environment-Variable-Speicher des Deployments.
- Keine Datenbank-Schreiboperationen öffentlich freigeben, bevor Authentifizierung, Autorisierung, Eingabevalidierung und geeignete Zugriffskontrollen umgesetzt und getestet sind.
- Rollen aus dem Datenmodell allein stellen noch keine wirksame Zugriffskontrolle dar.
- Vor Produktivbetrieb sind Datenschutzanforderungen, Protokollierung, Backup-/Restore-Verfahren, Rate Limiting und Fehlerbehandlung zu prüfen.
- Datenbankzugriffe sollten mit minimal notwendigen Berechtigungen erfolgen.

## Redaktionelle Qualität

Religiöse und historische Inhalte benötigen besondere Sorgfalt. Starter-Inhalte sind als Einstieg und nicht als abschließende wissenschaftliche oder religiöse Referenz zu verstehen. Vor einer öffentlichen Veröffentlichung sollten Inhalte:

- mit nachvollziehbaren Quellen belegt werden,
- durch fachkundige Personen redaktionell geprüft werden,
- bei unterschiedlichen historischen oder rechtlichen Auffassungen entsprechend eingeordnet werden,
- sprachlich konsistent und regelmäßig aktualisiert werden.

## Roadmap

### Phase 1 – Engineering Foundation
- [ ] reproduzierbare Builds und grüne CI-Pipeline
- [ ] automatisierte Unit-/Integrationstests
- [ ] Prisma-Migrationsstrategie
- [ ] strukturierte Logs und belastbare Health-Checks

### Phase 2 – Identity & Access
- [ ] Registrierung und Anmeldung
- [ ] sichere Session-Verwaltung
- [ ] rollenbasierte Autorisierung für USER, EDITOR und ADMIN
- [ ] geschützte API-Endpunkte

### Phase 3 – Learning Experience
- [ ] Kurs- und Lektion-Detailseiten
- [ ] persistenter Lernfortschritt und Lesezeichen
- [ ] Quiz- und Wissensüberprüfungen
- [ ] barrierearme und mobile Lernoberfläche

### Phase 4 – Editorial CMS
- [ ] Admin-Dashboard
- [ ] Entwurf, Prüfung und Veröffentlichung
- [ ] Quellenverwaltung und Versionshistorie
- [ ] redaktionelle Rollen und Audit-Log

### Phase 5 – Production Readiness
- [ ] E2E-Tests
- [ ] Monitoring und Fehlertracking
- [ ] Backup-/Restore-Tests
- [ ] Performance-, Security- und Accessibility-Audit

## Mitwirkung

Änderungen sollten möglichst klein und nachvollziehbar sein:

1. Feature- oder Fix-Branch erstellen.
2. Implementierung und passende Tests ergänzen.
3. Typecheck, Lint und Build lokal ausführen.
4. Pull Request mit Kontext, Änderung und Prüfergebnis eröffnen.

## Lizenz

Eine Lizenz ist derzeit nicht festgelegt. Bis eine Lizenzdatei ergänzt wurde, gelten die üblichen urheberrechtlichen Einschränkungen; eine freie Weiterverwendung oder Verteilung wird nicht ausdrücklich eingeräumt.

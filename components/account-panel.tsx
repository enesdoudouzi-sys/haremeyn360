"use client";

import { FormEvent, useEffect, useState } from "react";

type AccountUser = { id: string; email: string; name: string | null; role: "USER" | "EDITOR" | "ADMIN" };

export function AccountPanel() {
  const [user, setUser] = useState<AccountUser | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [progressCount, setProgressCount] = useState<number | null>(null);
  const [bookmarkCount, setBookmarkCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me").then(async (response) => {
      if (!response.ok) return null;
      const result = await response.json();
      return result.user as AccountUser;
    }).then((currentUser) => {
      if (active) setUser(currentUser);
    }).catch(() => {
      if (active) setError("Sitzungsstatus konnte nicht geladen werden.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user) {
      setProgressCount(null);
      setBookmarkCount(null);
      return;
    }
    let active = true;
    Promise.all([fetch("/api/progress"), fetch("/api/bookmarks")]).then(async ([progress, bookmarks]) => {
      const [progressData, bookmarkData] = await Promise.all([progress.json(), bookmarks.json()]);
      if (!active) return;
      if (progress.ok) setProgressCount(progressData.data.length);
      if (bookmarks.ok) setBookmarkCount(bookmarkData.data.length);
    }).catch(() => undefined);
    return () => { active = false; };
  }, [user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`/api/auth/${mode === "register" ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, ...(mode === "register" ? { name } : {}) }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Anmeldung fehlgeschlagen.");
        return;
      }
      setUser(result.user as AccountUser);
      setPassword("");
    } catch {
      setError("Server nicht erreichbar. Bitte später erneut versuchen.");
    } finally {
      setSubmitting(false);
    }
  }

  async function logout() {
    setSubmitting(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setName("");
      setPassword("");
      setError("");
    } catch {
      setError("Abmeldung derzeit nicht möglich.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="account-panel"><p>Sitzung wird geprüft …</p></div>;

  if (user) {
    return <section className="account-panel">
      <div className="account-success"><span>✓</span><div><small>ANGEMELDET</small><h2>Willkommen{user.name ? `, ${user.name}` : ""}.</h2><p>{user.email}</p></div></div>
      <div className="account-stats">
        <article><small>Abgeschlossene / begonnene Lektionen</small><strong>{progressCount ?? "—"}</strong></article>
        <article><small>Gespeicherte Lesezeichen</small><strong>{bookmarkCount ?? "—"}</strong></article>
        <article><small>Kontorolle</small><strong>{user.role}</strong></article>
      </div>
      <p className="account-note">Dein Lernfortschritt und deine Lesezeichen werden deinem Konto zugeordnet.</p>
      <button className="btn account-button" onClick={logout} disabled={submitting}>{submitting ? "Wird abgemeldet …" : "Abmelden"}</button>
    </section>;
  }

  return <section className="account-panel">
    <div className="account-tabs">
      <button className={mode === "login" ? "selected" : ""} onClick={() => { setMode("login"); setError(""); }}>Anmelden</button>
      <button className={mode === "register" ? "selected" : ""} onClick={() => { setMode("register"); setError(""); }}>Konto erstellen</button>
    </div>
    <small>{mode === "register" ? "DEIN LERNWEG BEGINNT HIER" : "WILLKOMMEN ZURÜCK"}</small>
    <h2>{mode === "register" ? "Konto erstellen" : "Bei HAREMEYN 360° anmelden"}</h2>
    <p className="account-note">Speichere deinen Lernfortschritt und merke dir wichtige Inhalte für deine Haremeyn-Reise.</p>
    <form className="account-form" onSubmit={submit}>
      {mode === "register" && <label>Name<input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={80} required autoComplete="name" /></label>}
      <label>E-Mail-Adresse<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} autoComplete="email" /></label>
      <label>Passwort<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={mode === "register" ? 12 : 1} maxLength={72} autoComplete={mode === "register" ? "new-password" : "current-password"} /></label>
      {mode === "register" && <small className="account-hint">Mindestens 12 Zeichen.</small>}
      {error && <p className="account-error" role="alert">{error}</p>}
      <button className="btn account-button" type="submit" disabled={submitting}>{submitting ? "Bitte warten …" : mode === "register" ? "Konto sicher erstellen" : "Anmelden"}</button>
    </form>
  </section>;
}

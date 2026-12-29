import { Shell } from "@/components/shell";
import { AccountPanel } from "@/components/account-panel";

export const metadata = { title: "Mein Konto", robots: { index: false, follow: false } };

export default function AccountPage() {
  return <Shell active="Mein Konto">
    <div className="content">
      <div className="page-heading">
        <div><small>PERSÖNLICHER LERNBEREICH</small><h1>Mein Konto</h1><p className="lead">Dein Lernfortschritt, deine Merkliste und dein persönlicher Zugang zu HAREMEYN 360°.</p></div>
        <div className="heading-mark">۞</div>
      </div>
      <AccountPanel />
    </div>
  </Shell>;
}

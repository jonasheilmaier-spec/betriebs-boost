import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

const privacyLink = "text-foreground underline underline-offset-4";
const sections = [
  { title: "1. Verantwortlicher", content: <>Jonas Julian Heilmaier, Gröppenstraße 8, 85465 Langenpreising<br />E-Mail: <a href={`mailto:${EMAIL}`} className={privacyLink}>{EMAIL}</a><br />Telefon: <a href={PHONE_TEL} className={privacyLink}>{PHONE_DISPLAY}</a></> },
  { title: "2. Hosting und Server-Logfiles", content: <>Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim Aufruf können technisch notwendige Daten (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp) zur Bereitstellung und Absicherung der Website verarbeitet werden. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und stabilen Betrieb der Website). Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von Standardvertragsklauseln. Informationen finden Sie in der <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={privacyLink}>Datenschutzerklärung von Vercel</a>.</> },
  { title: "3. Kontaktformular", content: <>Wenn Sie das Formular nutzen, verarbeiten wir Name, Telefonnummer und Ihre optionale Nachricht, ausschließlich um Ihre Anfrage zu beantworten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO, die Sie jederzeit widerrufen können.</> },
  { title: "4. Formularversand über Formspree", content: <>Zur Übermittlung nutzen wir Formspree (Formspree, Inc., USA). Ihre Angaben werden dabei auf Servern von Formspree verarbeitet und an uns weitergeleitet. Die Übermittlung in die USA erfolgt auf Grundlage von Standardvertragsklauseln. Weitere Informationen: <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={privacyLink}>formspree.io/legal/privacy-policy</a></> },
  { title: "5. Kontakt per Telefon, E-Mail und WhatsApp", content: <>Wenn Sie uns anrufen, schreiben oder per WhatsApp (Meta Platforms Ireland Ltd.) kontaktieren, verarbeiten wir Ihre Angaben zur Beantwortung Ihrer Anfrage. Für WhatsApp gelten zusätzlich die <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={privacyLink}>Datenschutzhinweise von WhatsApp</a>.</> },
  { title: "6. Speicherdauer", content: <>Wir löschen Ihre Anfrage, sobald sie erledigt ist und keine gesetzlichen Aufbewahrungspflichten bestehen.</> },
  { title: "7. Ihre Rechte", content: <>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch (Art. 15–21 DSGVO) und Widerruf einer Einwilligung. Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, in Bayern beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA).</> },
  { title: "8. Cookies und Tracking", content: <>Diese Website setzt keine Tracking- oder Analyse-Cookies. Unser Hosting-Anbieter setzt ein technisch notwendiges Cookie, damit alle geladenen Seiten aus derselben Version der Website stammen. Es enthält keine Informationen über Sie und läuft innerhalb von 7 Tagen ab.</> },
  { title: "9. Besuchsstatistiken", content: <>Lovable erhebt für uns Besuchsstatistiken ohne Cookies, ohne Speicherung auf Ihrem Gerät und ohne Sie zu identifizieren. IP-Adressen werden nicht gespeichert. Erfasst werden besuchte Seiten, Herkunftsseiten, Land, Browser, Betriebssystem, Gerätetyp, Aufenthaltsdauer, Ladegeschwindigkeit, Fehler und Klicks auf Links und Schaltflächen. Klicks und andere Aktionen werden für alle Besucher erfasst, sofern Ihr Browser kein Global-Privacy-Control-Signal sendet. Grundlegende Besuchsstatistiken (besuchte Seiten, Aufenthaltsdauer, Ladegeschwindigkeit und Fehler) werden für alle Besucher gezählt, ohne Cookies und ohne Sie zu identifizieren. Detaillierte Daten werden 90 Tage, tägliche Zusammenfassungen ein Jahr aufbewahrt. Die <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className={privacyLink}>Datenschutzerklärung von Lovable</a> erläutert den Umgang mit diesen Daten.</> },
];

const Datenschutz = () => (
  <div className="min-h-screen bg-background">
    <div className="container-tight py-16 sm:py-24">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" />Zur Startseite
      </Link>
      <h1 className="mt-8 text-4xl font-bold tracking-tight text-primary sm:text-5xl">Datenschutzerklärung</h1>
      <div className="mt-10 max-w-2xl space-y-10 text-base leading-relaxed text-foreground">
        {sections.map(({ title, content }) => (
          <section key={title}>
            <h2 className="text-lg font-semibold text-primary">{title}</h2>
            <p className="mt-3 break-words text-muted-foreground">{content}</p>
          </section>
        ))}
      </div>
    </div>
  </div>
);

export default Datenschutz;

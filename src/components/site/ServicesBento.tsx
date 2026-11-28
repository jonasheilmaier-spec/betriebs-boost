import { NotebookPen, Clock, MailCheck, Mic, PhoneCall } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

const tiles = [
  { icon: NotebookPen, title: "Digitales Berichtsheft", text: "Tagesberichte direkt vom Handy erfassen, auch ohne Netz, mit Fotos und PDF für den Auftraggeber.", cls: "md:col-span-2", big: true, compact: true },
  { icon: Clock, title: "Stundenerfassung und Auswertung", text: "Arbeitszeiten je Mitarbeiter und Baustelle auf einen Blick. Jede Änderung ist nachvollziehbar." },
  { icon: MailCheck, title: "E-Mail-Sortierung", text: "Kundenanfragen werden erkannt und nach oben sortiert, Werbung und Rechnungen getrennt.", compact: true },
  { icon: Mic, title: "Sprachnachricht statt Tippen", text: "Aufgaben und Termine ins Handy sprechen. Sie erscheinen als Aufgabe im Kalender.", badge: "In Planung" },
  { icon: PhoneCall, title: "Telefonassistent", text: "Nimmt Anrufe an, wenn Sie auf der Baustelle sind, und sendet Ihnen eine Zusammenfassung.", badge: "Optional" },
];

const ServicesBento = () => (
  <section id="leistungen" className="section bg-surface-soft">
    <div className="container-tight">
      <Reveal><h2 className="text-headline">Was ich für Sie <span className="text-primary">übernehme.</span></h2></Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {tiles.map(({ icon: Icon, title, text, cls, big, badge, compact }, i) => (
          <Reveal key={title} delay={i * 60} className={cn(cls)}>
            <div className="group relative flex h-full flex-col rounded-lg border border-border bg-card p-7 shadow-card transition-colors hover:border-input">
              {badge && (
                <span className="absolute right-5 top-5 rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold text-primary">{badge}</span>
              )}
              <Icon className={cn("text-primary", big ? "h-12 w-12" : "h-7 w-7")} />
              <div className={compact ? "pt-4" : "mt-auto pt-8"}>
                <h3 className={cn("font-bold", big ? "text-3xl sm:text-4xl" : "text-xl")}>{title}</h3>
                <p className={cn("mt-2 text-muted-foreground", big && "text-lg")}>{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-10 text-lg text-muted-foreground">
        Ich beginne dort, wo bei Ihnen die meiste Zeit verloren geht.
      </p>
    </div>
  </section>
);

export default ServicesBento;

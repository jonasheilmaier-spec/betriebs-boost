import { NotebookPen, Clock, MailCheck, Mic, FileText, PhoneCall } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

const tiles = [
  { icon: NotebookPen, title: "Digitales Berichtsheft", text: "Tagesbericht vom Handy, auch ohne Netz. Mit Fotos und PDF für den Auftraggeber.", cls: "md:col-span-2 md:row-span-2", big: true },
  { icon: Clock, title: "Stunden & Auswertung", text: "Arbeitszeiten je Mitarbeiter und Baustelle. Übersicht für den Chef, jede Änderung nachvollziehbar." },
  { icon: MailCheck, title: "E-Mail-Sortierung", text: "Anfragen nach oben, Werbung nach unten." },
  { icon: Mic, title: "Sprachnachricht statt Tippen", text: "Aufgabe ins Handy sprechen, landet als To-do im Kalender." },
  { icon: FileText, title: "Angebote & Rechnungen", text: "Aus Ihren Eckdaten entsteht der Entwurf. Angebunden an Ihre vorhandene Software (je nach Programm und Version)." },
  { icon: PhoneCall, title: "Telefonassistent", text: "Geht ran, wenn Sie auf der Baustelle sind.", optional: true },
];

const ServicesBento = () => (
  <section id="leistungen" className="section">
    <div className="container-tight">
      <Reveal><h2 className="text-headline">Was ich Ihnen <span className="text-primary">abnehme.</span></h2></Reveal>
      <div className="mt-14 grid auto-rows-fr gap-4 md:grid-cols-3">
        {tiles.map(({ icon: Icon, title, text, cls, big, optional }, i) => (
          <Reveal key={title} delay={i * 60} className={cn(cls)}>
            <div className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary">
              {optional && (
                <span className="absolute right-5 top-5 rounded-full border border-primary/40 px-2.5 py-0.5 text-xs font-semibold text-primary">Optional</span>
              )}
              <Icon className={cn("text-primary", big ? "h-12 w-12" : "h-7 w-7")} />
              <div className="mt-auto pt-8">
                <h3 className={cn("font-bold", big ? "text-3xl sm:text-4xl" : "text-xl")}>{title}</h3>
                <p className={cn("mt-2 text-muted-foreground", big && "text-lg")}>{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-10 text-lg text-muted-foreground">
        Nicht alles auf einmal. Wir fangen dort an, wo es bei Ihnen <span className="text-foreground">am meisten Zeit kostet.</span>
      </p>
    </div>
  </section>
);

export default ServicesBento;

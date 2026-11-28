import { ClipboardList, Clock, Inbox } from "lucide-react";
import Reveal from "./Reveal";

const problems = [
  { icon: ClipboardList, title: "Berichte abends nachtippen" },
  { icon: Clock, title: "Stunden und Material doppelt erfassen" },
  { icon: Inbox, title: "E-Mails zwischen Baustelle und Büro liegen lassen" },
];

const ProblemSection = () => (
  <section id="problem" className="section">
    <div className="container-tight">
      <Reveal>
        <h2 className="text-headline max-w-4xl">
          Der Papierkram frisst Ihre Abende.
        </h2>
        <p className="mt-6 max-w-4xl text-lg leading-relaxed text-muted-foreground">Laut Umfrage des Zentralverbands des Deutschen Handwerks (2023) ist der Bürokratieaufwand für 74 % der Betriebe in den letzten fünf Jahren gestiegen.</p>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map(({ icon: Icon, title }, i) => (
          <Reveal key={title} delay={i * 80}>
            <div className="h-full rounded-lg border border-border bg-card p-6 shadow-card">
              <Icon className="h-7 w-7 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Quelle: ZDH-Sonderumfrage Bürokratiebelastung, 2023</p>
    </div>
  </section>
);

export default ProblemSection;

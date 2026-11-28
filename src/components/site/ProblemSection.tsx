import { ClipboardList, Moon, Inbox, Search } from "lucide-react";
import Reveal from "./Reveal";

const problems = [
  { icon: ClipboardList, title: "Zettelwirtschaft", text: "Stundenzettel liegen im Auto, nicht im System." },
  { icon: Moon, title: "Büro nach Feierabend", text: "Angebote und Rechnungen fressen den Abend." },
  { icon: Inbox, title: "Postfach-Chaos", text: "Die wichtige Anfrage geht zwischen Werbung und Rechnungen unter." },
  { icon: Search, title: "Stundensuche", text: "Am Monatsende fehlt die Übersicht." },
];

const ProblemSection = () => (
  <section className="section">
    <div className="container-tight">
      <Reveal>
        <h2 className="text-headline max-w-4xl">
          Der Tag endet auf der Baustelle. <span className="text-primary">Die Arbeit nicht.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 80}>
            <div className="h-full rounded-lg border border-border bg-card p-6 shadow-card">
              <Icon className="h-7 w-7 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;

import { ClipboardList, Moon, Inbox, Search } from "lucide-react";
import Reveal from "./Reveal";

const problems = [
  { icon: ClipboardList, title: "Handschriftliche Zettel", text: "Stundenzettel und Berichte gehen verloren oder werden erst abends nachgetragen." },
  { icon: Moon, title: "Büroarbeit nach Feierabend", text: "Angebote und Rechnungen werden abends erledigt." },
  { icon: Inbox, title: "Unübersichtliches Postfach", text: "Wichtige Kundenanfragen gehen zwischen Werbung und Rechnungen unter." },
  { icon: Search, title: "Fehlende Übersicht", text: "Arbeitsstunden lassen sich erst am Monatsende auswerten." },
];

const ProblemSection = () => (
  <section className="section">
    <div className="container-tight">
      <Reveal>
        <h2 className="text-headline max-w-4xl">
          Der Arbeitstag endet auf der Baustelle. Die Büroarbeit <span className="text-primary">beginnt.</span>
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

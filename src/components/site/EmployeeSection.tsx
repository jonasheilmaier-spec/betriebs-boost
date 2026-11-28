import { Clock, Hand, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const points = [
  { icon: Clock, text: "Zwei Minuten am Tag statt Zettelwirtschaft" },
  { icon: Hand, text: "Große Tasten, bedienbar mit Arbeitshandschuhen" },
  { icon: ShieldCheck, text: "Keine Standort- oder Leistungsüberwachung – es geht um Dokumentation, nicht um Kontrolle." },
];

const EmployeeSection = () => (
  <section id="mitarbeiter" className="section">
    <div className="container-tight">
      <Reveal><h2 className="text-headline max-w-4xl">Ihre Leute müssen es wollen. Deshalb ist es einfach.</h2></Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {points.map(({ icon: Icon, text }, i) => (
          <Reveal key={text} delay={i * 80}>
            <div className="h-full rounded-lg border border-border bg-card p-6 shadow-card">
              <Icon className="h-7 w-7 text-primary" />
              <p className="mt-5 text-lg font-semibold">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default EmployeeSection;
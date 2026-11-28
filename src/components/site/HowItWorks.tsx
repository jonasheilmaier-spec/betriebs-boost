import Reveal from "./Reveal";

const steps = [
  { n: "01", title: "Gespräch", text: "Wir schauen uns Ihren Betrieb an." },
  { n: "02", title: "Konzept", text: "Ich zeige Ihnen, wo die meiste Zeit verloren geht." },
  { n: "03", title: "Umsetzung", text: "Ich baue es bei Ihnen vor Ort und weise Ihr Team ein." },
];

const HowItWorks = () => (
  <section id="ablauf" className="section">
    <div className="container-tight">
      <Reveal><h2 className="text-headline">Drei Schritte. <span className="text-primary">Kein Behördengang.</span></h2></Reveal>
      <ol className="mt-14 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 100}>
            <li className="h-full list-none border-t border-border pt-6">
              <span className="font-display text-5xl font-bold text-muted-foreground">{s.n}</span>
              <h3 className="mt-3 text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-lg text-muted-foreground">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;

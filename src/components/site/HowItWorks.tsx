import Reveal from "./Reveal";

const steps = [
  { n: "01", title: "Erstgespräch", text: "Ich lerne Ihren Betrieb und Ihre Abläufe kennen." },
  { n: "02", title: "Konzept", text: "Ich zeige Ihnen, wo die meiste Zeit verloren geht und was sich lohnt." },
  { n: "03", title: "Umsetzung", text: "Ich richte alles bei Ihnen vor Ort ein und weise Ihr Team ein." },
];

const HowItWorks = () => (
  <section id="ablauf" className="section">
    <div className="container-tight">
      <Reveal><h2 className="text-headline">In drei Schritten <span className="text-primary">zur Lösung.</span></h2></Reveal>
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

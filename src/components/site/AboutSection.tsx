import portrait from "@/assets/Jonas_Heilmaier.jpg.asset.json";
import Reveal from "./Reveal";

const AboutSection = () => (
  <section id="ueber-mich" className="section bg-surface-soft">
    <div className="container-tight grid items-center gap-10 md:grid-cols-[320px_1fr] md:gap-16">
      <Reveal>
        <img src={portrait.url} alt="Jonas Heilmaier, Betriebshelfer" loading="lazy"
          className="aspect-[4/5] w-full max-w-[320px] rounded-xl border border-border object-cover object-top grayscale-[30%]" />
      </Reveal>
      <Reveal delay={100}>
        <h2 className="text-headline">Kein Berater <span className="text-primary">im Anzug.</span></h2>
        <p className="mt-6 text-xl font-semibold">Ich bin Jonas Heilmaier.</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Gelernter Industriemechaniker, heute Wirtschaftsinformatiker. Ich war selbst in Handwerksbetrieben
          unterwegs und weiß, wie ein Tag auf der Baustelle läuft. Deshalb baue ich Lösungen, die man mit
          Handschuhen bedienen kann. Persönlich vor Ort im Raum München und Oberbayern.
        </p>
      </Reveal>
    </div>
  </section>
);

export default AboutSection;

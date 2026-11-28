import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  { q: "Brauche ich neue Software?", a: "Meistens nicht. Ich baue auf dem auf, was Sie schon nutzen. Wo etwas fehlt, kommt nur das dazu, was wirklich nötig ist." },
  { q: "Und wenn auf der Baustelle kein Netz ist?", a: "Dann wird trotzdem gespeichert. Sobald wieder Empfang da ist, wird alles übertragen." },
  { q: "Was passiert mit meinen Daten?", a: "Die bleiben Ihre. Alles läuft über Ihre eigenen Konten, auf Servern in der EU." },
  { q: "Was kostet das?", a: "Einrichtung ab 1.500 € einmalig, Betrieb und Support ab 300 € im Monat. Den festen Preis bekommen Sie nach dem Erstgespräch." },
  { q: "Muss ich mich mit Technik auskennen?", a: "Nein. Wenn Sie ein Handy bedienen können, reicht das. Ich richte alles ein und weise Ihr Team vor Ort ein." },
];

const FaqSection = () => (
  <section id="faq" className="section">
    <div className="container-tight max-w-4xl">
      <Reveal><h2 className="text-headline">Fragen? <span className="text-primary">Klar.</span></h2></Reveal>
      <Accordion type="single" collapsible className="mt-12">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-border">
            <AccordionTrigger className="min-h-[56px] text-left text-lg font-semibold hover:text-primary hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;

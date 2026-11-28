import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  { q: "Brauche ich neue Software?", a: "In der Regel nicht. Ich arbeite mit dem, was Sie bereits nutzen, und ergänze nur, was fehlt. Wie gut die Anbindung gelingt, hängt vom Programm und der Version ab. Das klären wir im Erstgespräch." },
  { q: "Was, wenn auf der Baustelle kein Netz ist?", a: "Berichte werden zunächst auf dem Handy gespeichert und automatisch gesendet, sobald wieder Verbindung besteht." },
  { q: "Was passiert mit meinen Daten?", a: "Die Konten gehören Ihnen, ich bin nur als Administrator eingeladen. Die Daten liegen auf Servern in der EU. Vor dem Start schließen wir einen Auftragsverarbeitungsvertrag." },
  { q: "Was kostet das?", a: "Einmalig ab 1.500 € für die Einrichtung, danach ab 300 € im Monat für Betrieb und Support. Den genauen Preis erhalten Sie nach dem Erstgespräch als festes Angebot." },
  { q: "Muss ich mich mit Technik auskennen?", a: "Nein. Ich richte alles ein und weise Ihr Team vor Ort ein. Die Bedienung ist auch mit Arbeitshandschuhen möglich." },
];

const FaqSection = () => (
  <section id="faq" className="section">
    <div className="container-tight max-w-4xl">
      <Reveal><h2 className="text-headline">Häufige <span className="text-primary">Fragen.</span></h2></Reveal>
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

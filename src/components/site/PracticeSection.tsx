import Reveal from "./Reveal";

const PracticeSection = () => (
  <section className="section !pb-10 sm:!pb-14">
    <div className="container-tight">
      <Reveal>
        <div className="max-w-3xl">
          <h2 className="text-headline">Aktuell in der Erprobung</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Das System läuft derzeit im Pilotbetrieb bei einem Garten- und Landschaftsbaubetrieb in Bayern. Ich entwickle es gemeinsam mit dem Betrieb weiter, damit es im Alltag funktioniert und nicht nur im Büro.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

export default PracticeSection;

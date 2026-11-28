import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { monthlySavings, formatEuro } from "@/lib/calculator";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

const Row = ({ label, value, display, min, max, step, onChange }: {
  label: string; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) => (
  <div>
    <div className="flex items-baseline justify-between gap-4">
      <label className="text-base font-medium">{label}</label>
      <span className="font-display text-2xl font-bold text-primary">{display}</span>
    </div>
    <Slider className="mt-4 py-3" aria-label={label} value={[value]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} />
  </div>
);

const CostCalculator = () => {
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(60);
  const [share, setShare] = useState(50);
  const result = monthlySavings(hours, rate, share);

  return (
    <section id="rechner" className="section">
      <div className="container-tight">
        <Reveal><h2 className="text-headline">Was Büroarbeit Sie <span className="text-primary">kostet.</span></h2></Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="space-y-8 rounded-2xl border border-border bg-card p-7">
            <Row label="Stunden pro Woche für Büroarbeit" value={hours} display={`${hours} h`} min={1} max={30} step={1} onChange={setHours} />
            <Row label="Ihr Stundensatz" value={rate} display={`${rate} €`} min={30} max={150} step={5} onChange={setRate} />
            <Row label="Davon lässt sich sparen" value={share} display={`${share} %`} min={10} max={90} step={5} onChange={setShare} />
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-primary/40 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.2),transparent_60%)] p-7">
            <p className="text-lg text-muted-foreground">Bis zu</p>
            <p className="font-display text-6xl font-black leading-none sm:text-7xl" aria-live="polite">
              <CountUp value={result} format={formatEuro} />
            </p>
            <p className="mt-2 text-lg text-muted-foreground">pro Monat</p>
            <p className="mt-8 text-xs text-muted-foreground">Beispielrechnung, abhängig vom Betrieb.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostCalculator;

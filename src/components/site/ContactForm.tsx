import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkokegpa";

const gewerke = ["Garten-/Landschaftsbau", "Maler", "Elektriker", "Fliesenleger", "Sanitär/Heizung", "Schreiner", "Zimmerer", "Bau/Tiefbau", "Sonstiges"];

const schema = z.object({
  name: z.string().trim().min(2, "Bitte Namen angeben.").max(100),
  phone: z.string().trim().min(6, "Bitte Telefonnummer angeben.").max(40).regex(/^[0-9+()\-\s/]+$/, "Nur Ziffern und + ( ) - /"),
  gewerk: z.string().optional(),
  problem: z.string().trim().max(1000).optional(),
  privacy: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz bestätigen." }) }),
});
type Values = z.infer<typeof schema>;

const field = "h-14 rounded-xl border-input bg-background text-base";

const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", gewerk: "", problem: "", privacy: false as unknown as true },
  });

  const onSubmit = async (v: Values) => {
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name, telefon: v.phone, gewerk: v.gewerk || "-", zeitfresser: v.problem || "-",
          _subject: `Neue Anfrage von ${v.name}`,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="kontakt" className="section bg-surface-soft">
      <div className="container-tight grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-headline">Erstgespräch <span className="text-primary">vereinbaren.</span></h2>
          <p className="mt-6 text-xl text-muted-foreground">Kurz und unverbindlich. Ich melde mich zeitnah bei Ihnen.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" variant="outline" className="h-14 rounded-[10px] border-input bg-card px-6 text-base">
              <a href={PHONE_TEL}><Phone className="h-5 w-5" /> Anrufen · {PHONE_DISPLAY}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 rounded-[10px] border-input bg-card px-6 text-base">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6 sm:p-8 shadow-card">
          {status === "done" ? (
            <div className="flex flex-col items-start gap-4 py-10">
              <CheckCircle2 className="h-12 w-12 text-success" />
              <p className="font-display text-4xl font-black">Angekommen. Ich melde mich.</p>
              <Button variant="link" className="px-0 text-primary" onClick={() => setStatus("idle")}>Weitere Anfrage senden</Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField control={form.control} name="name" render={({ field: f }) => (
                    <FormItem><FormLabel>Name *</FormLabel><FormControl><Input className={field} autoComplete="name" {...f} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field: f }) => (
                    <FormItem><FormLabel>Telefon *</FormLabel><FormControl><Input className={field} type="tel" autoComplete="tel" {...f} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="gewerk" render={({ field: f }) => (
                  <FormItem><FormLabel>Gewerk (optional)</FormLabel>
                    <Select onValueChange={f.onChange} value={f.value}>
                      <FormControl><SelectTrigger className={field}><SelectValue placeholder="Bitte wählen" /></SelectTrigger></FormControl>
                      <SelectContent>{gewerke.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                    </Select>
                  </FormItem>
                )} />
                <FormField control={form.control} name="problem" render={({ field: f }) => (
                  <FormItem><FormLabel>Was kostet Sie gerade am meisten Zeit? (optional)</FormLabel>
                    <FormControl><Textarea rows={4} className="rounded-xl border-input bg-background text-base" {...f} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="privacy" render={({ field: f }) => (
                  <FormItem>
                    <div className="flex items-start gap-3">
                      <FormControl><Checkbox className="mt-0.5 h-6 w-6" checked={f.value} onCheckedChange={(c) => f.onChange(c === true)} /></FormControl>
                      <FormLabel className="text-sm font-normal leading-relaxed text-muted-foreground">
                        Ich habe die <Link to="/datenschutz" className="text-primary underline underline-offset-4">Datenschutzerklärung</Link> gelesen und bin einverstanden, dass meine Angaben zur Kontaktaufnahme verwendet werden. *
                      </FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />
                {status === "error" && (
                  <p className="text-sm text-destructive">Hat nicht geklappt. Bitte nochmal versuchen oder direkt an <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> schreiben.</p>
                )}
                <Button type="submit" size="lg" disabled={status === "sending"} className="h-14 w-full rounded-[10px] text-base font-semibold">
                  {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" /> Wird gesendet…</> : "Erstgespräch anfragen"}
                </Button>
              </form>
            </Form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

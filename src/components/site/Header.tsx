import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

const Header = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border bg-background/70 backdrop-blur-xl">
    <div className="container-tight flex h-16 items-center justify-between">
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
        <a href="#top" className="font-display text-lg font-black tracking-normal">
          Betriebs<span className="text-primary">helfer</span>
        </a>
        <a href={PHONE_TEL} className="text-sm text-muted-foreground hover:text-primary">{PHONE_DISPLAY}</a>
      </div>
      <Button asChild className="h-11 rounded-[10px] px-5 font-semibold">
        <a href="#kontakt">Erstgespräch</a>
      </Button>
    </div>
  </header>
);

export default Header;

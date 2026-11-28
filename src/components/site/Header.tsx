import { Button } from "@/components/ui/button";

const Header = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border bg-background/70 backdrop-blur-xl">
    <div className="container-tight flex h-16 items-center justify-between">
      <a href="#top" className="font-display text-lg font-black tracking-normal">
        Betriebs<span className="text-primary">helfer</span>
      </a>
      <Button asChild className="h-11 rounded-[10px] px-5 font-semibold">
        <a href="#kontakt">Erstgespräch</a>
      </Button>
    </div>
  </header>
);

export default Header;

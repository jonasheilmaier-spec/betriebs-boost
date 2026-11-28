import { Phone, MessageCircle } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

const MobileCallBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/90 p-2 backdrop-blur-xl md:hidden">
    <a href={PHONE_TEL} className="flex h-14 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground">
      <Phone className="h-5 w-5" /> Anrufen
    </a>
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-xl border border-input bg-card font-semibold">
      <MessageCircle className="h-5 w-5" /> WhatsApp
    </a>
  </div>
);

export default MobileCallBar;

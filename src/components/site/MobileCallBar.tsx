import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

const MobileCallBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/90 p-2 backdrop-blur-xl md:hidden">
    <Button asChild className="h-14 font-semibold"><a href={PHONE_TEL}>
      <Phone className="h-5 w-5" /> Anrufen
    </a></Button>
    <Button asChild variant="outline" className="h-14 font-semibold"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      <MessageCircle className="h-5 w-5" /> WhatsApp
    </a></Button>
  </div>
);

export default MobileCallBar;

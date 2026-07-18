import { MessageSquare } from 'lucide-react';

export function WhatsAppFloating() {
  const whatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201035269808';

  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Tooltip message */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 bg-black text-gold text-xs font-bold uppercase tracking-wider py-1.5 px-3 rounded shadow-lg whitespace-nowrap transition-all duration-300 origin-right">
        Order via WhatsApp
      </span>
      
      {/* Floating button */}
      <a
        href={`https://wa.me/${whatsAppNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-gold text-black rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-gold-hover focus:outline-none relative"
        aria-label="Order on WhatsApp"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-gold/30 animate-ping pointer-events-none"></span>
        <MessageSquare className="w-6 h-6" />
      </a>
    </div>
  );
}

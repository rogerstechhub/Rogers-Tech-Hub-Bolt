import { MessageCircle } from 'lucide-react';
import { SITE, whatsappText } from '@/lib/site';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappText('Hello Rogers Tech Hub, I would like to inquire about your services.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 btn-whatsapp h-14 w-14 rounded-full shadow-card animate-float"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}

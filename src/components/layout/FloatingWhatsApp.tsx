import { WhatsAppIcon } from '@/components/ui/Icons';

interface FloatingWhatsAppProps {
  href: string;
}

export function FloatingWhatsApp({ href }: FloatingWhatsAppProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Arena Jewels on WhatsApp"
      className="floating-wa group fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 flex h-14 w-14 animate-[wa-in_0.6s_ease-out_0.6s_both] items-center justify-center rounded-full bg-gold text-ivory shadow-float transition-[background-color,color,transform,opacity] duration-300 hover:bg-gold-light hover:text-black active:scale-[0.96]"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}

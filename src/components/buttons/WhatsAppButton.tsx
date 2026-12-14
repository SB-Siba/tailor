import { buildWhatsAppUrl } from '@/config/whatsapp';
import { cn } from '@/utils/cn';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'whatsapp' | 'primary' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function WhatsAppButton({
  message,
  label = 'Enquire on WhatsApp',
  variant = 'whatsapp',
  size = 'md',
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variants = {
    whatsapp:
      'bg-[#169C4B] text-white hover:bg-[#12803D] border border-[#12803D] shadow-md hover:-translate-y-0.5',
    primary:
      'bg-burgundy text-ivory hover:bg-wine border border-gold/40 shadow-editorial hover:-translate-y-0.5',
    gold: 'bg-gold text-burgundy-deep hover:bg-gold-light border border-gold-dark/40 shadow-gold font-semibold hover:-translate-y-0.5',
    outline:
      'bg-transparent text-burgundy border border-burgundy/40 hover:border-burgundy hover:bg-burgundy/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm sm:text-base',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'btn-gold-sheen inline-flex items-center justify-center gap-2 rounded-editorial font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold',
        variants[variant],
        sizes[size],
        className
      )}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SP Collections on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#169C4B] px-4 py-3 text-white shadow-editorial transition-all duration-300 hover:scale-105 hover:bg-[#12803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.15em]">
        WhatsApp Enquiry
      </span>
    </a>
  );
}

'use client';

import { useState, type FormEvent } from 'react';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { buildWhatsAppLink, normaliseIndianMobile, whatsappMessages } from '@/lib/whatsapp';

type Errors = Partial<Record<'name' | 'mobile' | 'idea', string>>;

/** Opens WhatsApp with the three answers. Nothing is stored or sent anywhere else. */
export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const mobile = String(data.get('mobile') ?? '');
    const idea = String(data.get('idea') ?? '').trim();
    const next: Errors = {};
    if (!name) next.name = 'Please enter your name';
    if (!normaliseIndianMobile(mobile)) next.mobile = 'Please enter a 10-digit mobile number';
    if (!idea || idea.length > 500) next.idea = 'Please tell us a little about the piece';
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    window.open(buildWhatsAppLink(whatsappMessages.visitForm({ name, mobile, idea })), '_blank', 'noopener,noreferrer');
  };

  const field =
    'mt-3 block w-full border-0 border-b border-gold/50 bg-transparent px-0 py-3 text-body text-black placeholder:text-grey/70 focus:border-gold focus:ring-0 focus:outline-none';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <Field id="name" label="Name" error={errors.name}>
        <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
      </Field>
      <Field id="mobile" label="Mobile number" error={errors.mobile}>
        <input
          id="mobile"
          name="mobile"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          className={field}
          aria-invalid={!!errors.mobile}
          aria-describedby={errors.mobile ? 'mobile-error' : undefined}
        />
      </Field>
      <Field id="idea" label="What would you like us to create?" error={errors.idea}>
        <textarea
          id="idea"
          name="idea"
          rows={4}
          maxLength={500}
          className={`${field} resize-none`}
          aria-invalid={!!errors.idea}
          aria-describedby={errors.idea ? 'idea-error' : undefined}
        />
      </Field>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center gap-2.5 self-start bg-gold px-7 py-4 text-button font-medium tracking-[0.14em] text-black uppercase transition-colors duration-300 hover:bg-gold-light active:scale-[0.98]"
      >
        <WhatsAppIcon size={18} />
        Send on WhatsApp
      </button>
      <p className="text-small text-grey">This opens WhatsApp with your message ready to send. Nothing is stored on this website.</p>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-small font-medium text-black">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small text-black">
          <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-gold" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

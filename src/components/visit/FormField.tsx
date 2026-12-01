import type { ReactNode } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

/** Label, control and a gentle message under it (no red error walls). */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-small font-medium text-black">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small text-black">
          <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-gold" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

import { Reveal } from '@/components/media/Reveal';
import type { ReactNode } from 'react';

/** Page heading block, clearing the fixed solid header. */
interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <div className="container-luxe gutter pt-[calc(60px+env(safe-area-inset-top)+4rem)] pb-12 lg:pt-[calc(72px+6rem)] lg:pb-16">
      <Reveal>
        <p className="eyebrow text-grey">{eyebrow}</p>
        <h1 className="mt-4 max-w-[18ch] text-h1">{title}</h1>
        {children && <div className="mt-6 max-w-[720px] text-lead text-grey">{children}</div>}
      </Reveal>
    </div>
  );
}

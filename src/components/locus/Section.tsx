import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const btnPrimary =
  'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto sm:px-6 sm:text-base';

export const btnPrimaryCompact =
  'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export const btnSecondary =
  'inline-flex max-w-full min-h-[44px] items-center gap-1 whitespace-nowrap text-sm font-semibold text-primary underline underline-offset-4 decoration-line transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base';

export const btnSecondaryOnDark =
  'inline-flex max-w-full min-h-[44px] items-center gap-1 whitespace-nowrap text-sm font-semibold text-white underline underline-offset-4 decoration-white/40 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base';

export const btnNeutral =
  'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] border border-line bg-white px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:px-6 sm:text-base';

export const btnPrimaryBlock =
  'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:px-6 sm:text-base';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(getPrefersReducedMotion);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

const spacingClass = {
  lg: 'py-20 md:py-32',
  md: 'py-16 md:py-24',
  sm: 'py-12 md:py-16',
} as const;

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  spacing?: keyof typeof spacingClass;
  hero?: boolean;
  split?: {
    eyebrow?: string;
    title: string;
    support?: string;
  };
};

export default function Section({
  id,
  children,
  className = '',
  spacing = 'lg',
  hero = false,
  split,
}: SectionProps) {
  const reduced = usePrefersReducedMotion();
  const padding = hero
    ? 'pt-28 pb-20 md:pt-36 md:pb-32'
    : spacingClass[spacing];
  const classes = `scroll-mt-28 ${padding} ${className}`;

  const inner = split ? (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-5 md:px-8">
      <div className="grid md:grid-cols-12 md:gap-x-12">
        <div className="min-w-0 md:col-span-4 md:sticky md:top-28 md:self-start">
          {split.eyebrow ? (
            <p className="mb-3 text-xs font-semibold tracking-wide text-accent">
              {split.eyebrow}
            </p>
          ) : null}
          <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.015em] md:text-[2.125rem]">
            {split.title}
          </h2>
          {split.support ? (
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-pretty text-primary-light md:text-[17px]">
              {split.support}
            </p>
          ) : null}
        </div>
        <div className="mt-10 min-w-0 break-words md:col-span-7 md:col-start-6 md:mt-0">
          {children}
        </div>
      </div>
    </div>
  ) : (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-5 md:px-8">{children}</div>
  );

  if (reduced) {
    return (
      <section id={id} className={classes}>
        {inner}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={classes}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {inner}
    </motion.section>
  );
}

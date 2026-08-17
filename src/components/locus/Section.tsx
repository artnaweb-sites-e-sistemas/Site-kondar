import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const btnPrimary =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:w-auto sm:px-6 sm:text-base';

export const btnPrimaryCompact =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export const btnSecondary =
  'inline-flex max-w-full items-center gap-1 whitespace-nowrap text-sm font-semibold text-primary underline underline-offset-4 decoration-line transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base';

export const btnSecondaryOnDark =
  'inline-flex max-w-full items-center gap-1 whitespace-nowrap text-sm font-semibold text-white underline underline-offset-4 decoration-white/40 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base';

export const btnNeutral =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:px-6 sm:text-base';

export const btnPrimaryBlock =
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent w-full sm:px-6 sm:text-base';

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

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, children, className = '' }: SectionProps) {
  const reduced = usePrefersReducedMotion();
  const classes = `scroll-mt-24 py-20 md:py-28 ${className}`;
  const inner = (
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

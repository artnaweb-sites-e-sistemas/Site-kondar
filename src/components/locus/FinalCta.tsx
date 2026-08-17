import { finalCta, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary, btnSecondaryOnDark } from './Section';

export default function FinalCta() {
  return (
    <Section id="contato" className="bg-primary-dark text-white">
      <h2 className="max-w-2xl text-2xl font-semibold tracking-tight md:text-[2rem]">
        {finalCta.title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
        {finalCta.subtitle}
      </p>
      <div className="mt-8 flex flex-col items-start gap-4">
        <a
          href={waLink(waMessages.diagnostico)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnPrimary}
        >
          {finalCta.primaryCta}
        </a>
        <a
          href={waLink(waMessages.specialist)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnSecondaryOnDark}
        >
          {finalCta.secondaryCta}
        </a>
      </div>
      <p className="mt-6 text-sm text-white/80">{finalCta.microcopy}</p>
    </Section>
  );
}

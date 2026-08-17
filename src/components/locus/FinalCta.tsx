import { finalCta, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary, btnSecondaryOnDark } from './Section';

export default function FinalCta() {
  return (
    <Section id="contato" className="bg-primary-dark text-white" spacing="lg">
      <div className="max-w-3xl">
        <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.015em] md:text-[2.125rem]">
          {finalCta.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-pretty text-white/80 md:text-[17px]">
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
      </div>
    </Section>
  );
}

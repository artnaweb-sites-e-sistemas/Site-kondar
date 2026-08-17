import { hero, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary, btnSecondary } from './Section';

export default function Hero() {
  return (
    <Section id="inicio" className="bg-white">
      <div className="max-w-3xl pt-16 md:pt-20">
        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">
          {hero.titleLine1}
          <br />
          {hero.titleLine2}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-primary-light md:text-lg">
          {hero.subtitle}
        </p>
        <div className="mt-8 flex flex-col items-start gap-4">
          <a
            href={waLink(waMessages.diagnostico)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnPrimary}
          >
            {hero.primaryCta}
          </a>
          <a href="#locus" className={btnSecondary}>
            {hero.secondaryCta}
          </a>
        </div>
        <p className="mt-6 text-sm text-primary-light">{hero.microcopy}</p>
        <p className="mt-4 text-sm text-primary-light">{hero.context}</p>
      </div>
    </Section>
  );
}

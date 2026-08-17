import { hero, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary, btnSecondary } from './Section';
import ScoreScale from './ScoreScale';

export default function Hero() {
  return (
    <Section id="inicio" className="bg-white" hero>
      <div className="max-w-3xl">
        <h1 className="text-balance text-[2rem] font-bold leading-[1.08] tracking-[-0.02em] md:text-[3.25rem]">
          {hero.titleLine1}
          <br />
          {hero.titleLine2}
        </h1>
        <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-pretty text-primary-light md:text-[17px]">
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
          <a href="#diagnostico-locus" className={btnSecondary}>
            {hero.secondaryCta}
          </a>
        </div>
        <div className="mt-12">
          <ScoreScale variant="compact" />
        </div>
      </div>
    </Section>
  );
}

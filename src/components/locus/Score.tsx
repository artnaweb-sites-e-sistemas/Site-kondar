import { score, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary } from './Section';
import SectionHeader from './SectionHeader';
import ScoreScale from './ScoreScale';

export default function Score() {
  return (
    <Section id="score" className="bg-white" spacing="lg">
      <div className="max-w-3xl">
        <SectionHeader eyebrow={score.eyebrow} title={score.title}>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-pretty text-primary-light md:text-[17px]">
            {score.text}
          </p>
        </SectionHeader>
      </div>
      <div className="mt-10 max-w-4xl">
        <ScoreScale variant="full" />
      </div>
      <p className="mt-8 max-w-3xl text-sm text-primary-light">{score.criteriaLine}</p>
      <div className="mt-10">
        <a
          href={waLink(waMessages.diagnostico)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnPrimary}
        >
          {score.cta}
        </a>
      </div>
    </Section>
  );
}

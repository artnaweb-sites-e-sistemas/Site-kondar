import { score, scoreCriteria, scoreLevels, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary } from './Section';
import SectionHeader from './SectionHeader';

export default function Score() {
  return (
    <Section id="diagnostico" className="bg-surface">
      <SectionHeader title={score.title}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light md:text-lg">
          {score.text}
        </p>
      </SectionHeader>

      <div className="flex items-baseline gap-2">
        <h3 className="text-base font-semibold">{score.criteriaLabel}</h3>
        <span className="text-xs tabular-nums text-primary-light">
          {scoreCriteria.length}
        </span>
      </div>
      <p className="mt-3 max-w-3xl text-sm text-primary-light md:text-base">
        {scoreCriteria
          .map((item, index) =>
            index === 0 ? item.charAt(0).toUpperCase() + item.slice(1) : item
          )
          .join(' · ')}
      </p>

      <h3 className="mt-12 text-base font-semibold">{score.classificationLabel}</h3>
      <div className="mt-2 divide-y divide-line">
        {scoreLevels.map((level) => (
          <div
            key={level.range}
            className="grid grid-cols-[4.75rem_1fr] gap-x-4 py-4 sm:grid-cols-[5.5rem_minmax(8rem,11rem)_1fr]"
          >
            <span
              className={`tabular-nums font-semibold ${
                level.highlight ? 'text-accent' : 'text-primary'
              }`}
            >
              {level.range}
            </span>
            <span
              className={`font-semibold ${
                level.highlight ? 'text-accent' : 'text-primary'
              }`}
            >
              {level.name}
            </span>
            <p className="col-span-2 mt-1 text-sm text-primary-light sm:col-span-1 sm:mt-0">
              {level.description}
            </p>
          </div>
        ))}
      </div>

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

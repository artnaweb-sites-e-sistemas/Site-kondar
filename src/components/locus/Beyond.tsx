import { beyond, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnSecondary } from './Section';

export default function Beyond() {
  return (
    <Section
      id="servicos"
      className="border-t border-line bg-white"
      spacing="md"
      split={{
        eyebrow: beyond.eyebrow,
        title: beyond.title,
        support: beyond.support,
      }}
    >
      <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
        {beyond.services.map((item) => (
          <li key={item} className="min-w-0 break-words">
            {item}
          </li>
        ))}
      </ul>

      {/* TODO: substituir por case real do cliente — números ilustrativos */}
      <div className="mt-8 border-t border-line pt-6">
        <p className="text-xl font-bold tabular-nums">
          De {beyond.caseFrom} para{' '}
          <span className="text-accent">{beyond.caseTo}</span> pontos no Locus Score
        </p>
        <p className="mt-2 text-sm text-primary-light">{beyond.caseText}</p>
      </div>

      <div className="mt-6">
        <a
          href={waLink(waMessages.specialist)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnSecondary}
        >
          {beyond.cta}
        </a>
      </div>
    </Section>
  );
}

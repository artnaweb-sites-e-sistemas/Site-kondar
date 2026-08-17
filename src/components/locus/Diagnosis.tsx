import { diagnosis } from '../../data/locus';
import Section from './Section';

export default function Diagnosis() {
  return (
    <Section
      id="diagnostico-locus"
      className="bg-surface"
      spacing="lg"
      split={{
        eyebrow: diagnosis.eyebrow,
        title: diagnosis.title,
        support: diagnosis.support,
      }}
    >
      <p className="max-w-[52ch] text-[15px] leading-[1.7] text-pretty text-primary-light md:text-[17px]">
        {diagnosis.paragraph}
      </p>
      <p className="mt-8 text-sm font-semibold text-primary">{diagnosis.label}</p>
      <ul className="mt-2 divide-y divide-line">
        {diagnosis.blockers.map((item) => (
          <li key={item} className="py-4 text-sm text-primary-light">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm font-semibold text-primary">{diagnosis.closing}</p>
    </Section>
  );
}

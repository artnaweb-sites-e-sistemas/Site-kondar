import { method } from '../../data/locus';
import Section, { btnSecondary } from './Section';
import SectionHeader from './SectionHeader';

export default function Method() {
  return (
    <Section id="locus" className="bg-white">
      <SectionHeader eyebrow={method.eyebrow} title={method.title}>
        <p className="mt-4 font-semibold text-accent">{method.tagline}</p>
        {method.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light md:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </SectionHeader>
      <a href="#diagnostico" className={btnSecondary}>
        {method.cta}
      </a>
    </Section>
  );
}

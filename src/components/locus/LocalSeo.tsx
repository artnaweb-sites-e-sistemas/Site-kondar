import { localSeo, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnSecondary } from './Section';

export default function LocalSeo() {
  return (
    <Section id="salvador" className="bg-white">
      <h2 className="max-w-3xl text-xl font-semibold tracking-tight md:text-2xl">
        {localSeo.title}
      </h2>
      {localSeo.paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-4 max-w-3xl text-sm text-primary-light md:text-base"
        >
          {paragraph}
        </p>
      ))}
      <div className="mt-6">
        <a
          href={waLink(waMessages.specialist)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnSecondary}
        >
          {localSeo.cta}
        </a>
      </div>
    </Section>
  );
}

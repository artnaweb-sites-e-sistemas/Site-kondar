import { services, servicesIntro, splitColumns, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnSecondary } from './Section';
import SectionHeader from './SectionHeader';

export default function Services() {
  const columns = splitColumns(services, 2);

  return (
    <Section id="servicos" className="bg-surface">
      <SectionHeader title={servicesIntro.title}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light md:text-lg">
          {servicesIntro.text}
        </p>
      </SectionHeader>

      <div className="grid md:grid-cols-2 md:gap-x-10">
        {columns.map((column, columnIndex) => (
          <div
            key={column[0].title}
            className={`divide-y divide-line ${
              columnIndex > 0 ? 'border-t border-line md:border-t-0' : ''
            }`}
          >
            {column.map((item) => (
              <div key={item.title} className="py-4">
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-primary-light">{item.description}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <a
          href={waLink(waMessages.services)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnSecondary}
        >
          {servicesIntro.cta}
        </a>
      </div>
    </Section>
  );
}

import { problem, problems, splitColumns } from '../../data/locus';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Problem() {
  const columns = splitColumns(problems, 2);

  return (
    <Section id="problema" className="bg-surface">
      <SectionHeader title={problem.title}>
        {problem.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light md:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </SectionHeader>

      <div className="flex items-baseline gap-2">
        <h3 className="text-base font-semibold">{problem.label}</h3>
        <span className="text-xs tabular-nums text-primary-light">{problems.length}</span>
      </div>

      <div className="mt-2 grid md:grid-cols-2 md:gap-x-10">
        {columns.map((column, columnIndex) => (
          <ul
            key={column[0]}
            className={`divide-y divide-line ${
              columnIndex > 0 ? 'border-t border-line md:border-t-0' : ''
            }`}
          >
            {column.map((item) => (
              <li key={item} className="py-4 text-base text-primary-light">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>

      <p className="mt-10 font-semibold text-primary">{problem.closing}</p>
    </Section>
  );
}

import { benefits } from '../../data/locus';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Benefits() {
  return (
    <Section id="beneficios" className="bg-white">
      <SectionHeader title="O que muda quando sua presença local é gerenciada estrategicamente?" />
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
        {benefits.map((item) => (
          <div key={item.number}>
            <p className="text-sm font-semibold tabular-nums text-accent">{item.number}</p>
            <h3 className="mt-2 text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-primary-light">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

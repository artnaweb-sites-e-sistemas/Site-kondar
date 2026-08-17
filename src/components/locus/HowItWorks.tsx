import { howItWorks, steps } from '../../data/locus';
import Section from './Section';

export default function HowItWorks() {
  return (
    <Section
      id="metodo"
      className="bg-surface"
      spacing="md"
      split={{
        eyebrow: howItWorks.eyebrow,
        title: howItWorks.title,
      }}
    >
      <ol className="divide-y divide-line">
        {steps.map((step) => (
          <li
            key={step.number}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-4"
          >
            <span className="text-sm tabular-nums text-primary-light">{step.number}</span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-primary">{step.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-primary-light">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

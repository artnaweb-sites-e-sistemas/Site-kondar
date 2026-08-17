import { deliverables, howItWorks, steps, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnPrimary } from './Section';
import SectionHeader from './SectionHeader';

export default function HowItWorks() {
  return (
    <Section id="metodo" className="bg-surface">
      <SectionHeader title={howItWorks.title} />

      <div className="divide-y divide-line">
        {steps.map((step) => (
          <div
            key={step.number}
            className="grid grid-cols-[2rem_1fr] gap-x-4 py-4 md:grid-cols-[2.5rem_12rem_1fr] md:gap-x-10"
          >
            <span className="tabular-nums text-primary-light">{step.number}</span>
            <h3 className="text-base font-semibold">{step.name}</h3>
            <p className="col-span-2 mt-1 text-sm text-primary-light md:col-span-1 md:mt-0">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <div className="flex items-baseline gap-2">
          <h3 className="text-base font-semibold">{howItWorks.deliverablesLabel}</h3>
          <span className="text-xs tabular-nums text-primary-light">
            {deliverables.length}
          </span>
        </div>
        <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {deliverables.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-primary-light">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <a
          href={waLink(waMessages.estruturar)}
          target="_blank"
          rel="noopener noreferrer"
          className={btnPrimary}
        >
          {howItWorks.cta}
        </a>
      </div>
    </Section>
  );
}

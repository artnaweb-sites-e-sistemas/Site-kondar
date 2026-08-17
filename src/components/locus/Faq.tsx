import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { faq } from '../../data/locus';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" className="bg-surface">
      <SectionHeader title="Perguntas frequentes" />
      <div className="divide-y divide-line border-y border-line">
        {faq.map((item, index) => {
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;
          const isOpen = openIndex === index;

          return (
            <div key={item.question}>
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-base md:text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp size={20} className="shrink-0 text-primary-light" aria-hidden="true" />
                  ) : (
                    <ChevronDown size={20} className="shrink-0 text-primary-light" aria-hidden="true" />
                  )}
                </button>
              </h3>
              {isOpen ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-4"
                >
                  <p className="max-w-2xl text-sm text-primary-light md:text-base">
                    {item.answer}
                  </p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

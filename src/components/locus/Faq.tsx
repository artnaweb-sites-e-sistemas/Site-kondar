import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { faq } from '../../data/locus';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" className="bg-surface" spacing="md">
      <div className="max-w-3xl">
        <SectionHeader title="Dúvidas frequentes" />
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faq.map((item, index) => {
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            const isOpen = openIndex === index;

            return (
              <div key={item.question}>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-primary md:text-[17px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="min-w-0 break-words">{item.question}</span>
                  {isOpen ? (
                    <ChevronUp size={20} className="shrink-0 text-primary-light" aria-hidden="true" />
                  ) : (
                    <ChevronDown size={20} className="shrink-0 text-primary-light" aria-hidden="true" />
                  )}
                </button>
                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-4"
                  >
                    <p className="max-w-[52ch] text-sm leading-relaxed text-primary-light">
                      {item.answer}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

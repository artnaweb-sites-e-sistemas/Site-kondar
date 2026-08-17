import { Check } from 'lucide-react';
import { plans, setup, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnNeutral, btnPrimaryBlock, btnSecondary } from './Section';
import SectionHeader from './SectionHeader';

export default function Plans() {
  return (
    <Section id="planos" className="bg-white">
      <SectionHeader title="Escolha o nível de gestão ideal para o seu negócio" />

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`flex flex-col rounded-xl border p-6 ${
              plan.recommended ? 'border-accent' : 'border-line'
            }`}
          >
            {plan.recommended ? (
              <p className="mb-2 text-xs font-semibold text-accent">Recomendado</p>
            ) : (
              <p className="mb-2 text-xs font-semibold invisible" aria-hidden="true">
                Recomendado
              </p>
            )}
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className="mt-2 text-sm text-primary-light">{plan.summary}</p>
            <p className="mt-3 text-sm">{plan.indication}</p>
            <div className="mt-6">
              <p className="text-xs text-primary-light">A partir de</p>
              <p className="text-2xl font-bold tabular-nums">
                R$ {plan.price}
                <span className="text-sm font-medium">/mês</span>
              </p>
            </div>
            <p className="mt-6 text-sm font-semibold">Inclui</p>
            <ul className="mt-3 space-y-2">
              {plan.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink(plan.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-auto pt-8 ${plan.recommended ? btnPrimaryBlock : btnNeutral}`}
            >
              {plan.cta}
            </a>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-2 md:items-end md:gap-x-10">
        <div>
          <h3 className="font-semibold">{setup.title}</h3>
          <p className="mt-3 max-w-2xl text-sm text-primary-light md:text-base">
            {setup.text}
          </p>
          <p className="mt-4 font-semibold tabular-nums">{setup.price}</p>
        </div>
        <div className="md:justify-self-end">
          <a
            href={waLink(waMessages.setup)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnSecondary}
          >
            {setup.cta}
          </a>
        </div>
      </div>
    </Section>
  );
}

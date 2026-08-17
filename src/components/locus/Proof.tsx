// Prova social ainda sem material do cliente. Não renderizar placeholders.
// Falta: avaliações, depoimentos, logos, números, vídeos.

import { differentials, proof, splitColumns, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import Section, { btnSecondary } from './Section';
import SectionHeader from './SectionHeader';

export default function Proof() {
  const columns = splitColumns(differentials, 2);

  return (
    <Section id="cases" className="bg-white">
      <SectionHeader title={proof.title}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-light md:text-lg">
          {proof.text}
        </p>
      </SectionHeader>

      <div className="grid md:grid-cols-2 md:gap-x-10">
        {columns.map((column, columnIndex) => (
          <ul
            key={column[0]}
            className={`divide-y divide-line ${
              columnIndex > 0 ? 'border-t border-line md:border-t-0' : ''
            }`}
          >
            {column.map((item) => (
              <li key={item} className="py-4 text-sm">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* TODO: substituir por case real fornecido pelo cliente — dados abaixo são ilustrativos */}
      <div className="mt-12 border-t border-line pt-8">
        <p className="text-2xl font-bold tabular-nums md:text-3xl">
          De {proof.caseFrom} para <span className="text-accent">{proof.caseTo}</span> pontos
        </p>
        <p className="mt-2 text-sm font-semibold">{proof.caseEyebrow}</p>
        <p className="mt-3 max-w-2xl text-sm text-primary-light md:text-base">
          {proof.caseText}
        </p>
        <div className="mt-4">
          <a
            href={waLink(waMessages.cases)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnSecondary}
          >
            {proof.caseCta}
          </a>
        </div>
      </div>
    </Section>
  );
}

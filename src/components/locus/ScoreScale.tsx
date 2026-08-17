import { scoreLevels, scoreMarkers, scoreSegments } from '../../data/locus';

type ScoreScaleProps = {
  variant: 'compact' | 'full';
};

export default function ScoreScale({ variant }: ScoreScaleProps) {
  return (
    <div
      role="img"
      aria-label="Escala do Locus Score, de 0 a 100 pontos, dividida em cinco níveis de maturidade"
      className={variant === 'compact' ? 'max-w-md' : 'w-full'}
    >
      <div className="flex h-2 w-full overflow-hidden rounded-full">
        {scoreSegments.map((segment) => (
          <div
            key={segment.tone}
            className={segment.tone}
            style={{ flex: `${segment.grow} 1 0%` }}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-2 flex w-full whitespace-nowrap text-[11px] tabular-nums text-primary-light">
        <div className="flex justify-between" style={{ flex: '39 1 0%' }}>
          <span>{scoreMarkers[0]}</span>
          <span>{scoreMarkers[1]}</span>
        </div>
        <span className="text-right" style={{ flex: '20 1 0%' }}>
          {scoreMarkers[2]}
        </span>
        <span className="text-right" style={{ flex: '20 1 0%' }}>
          {scoreMarkers[3]}
        </span>
        <span className="text-right" style={{ flex: '15 1 0%' }}>
          {scoreMarkers[4]}
        </span>
        <span className="text-right" style={{ flex: '6 1 0%' }}>
          {scoreMarkers[5]}
        </span>
      </div>

      {variant === 'compact' ? (
        <div className="mt-3">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs text-primary-light">Crítico</span>
            <span className="text-xs font-semibold text-accent">Referência Locus</span>
          </div>
          <p className="mt-2 text-xs text-primary-light">
            Locus Score — escala de maturidade da sua presença no Google
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-y-4 sm:grid-cols-5 sm:gap-x-6">
          {scoreLevels.map((level) => (
            <div key={level.range} className="min-w-0">
              <p className="text-xs tabular-nums text-primary-light">{level.range}</p>
              <p
                className={`mt-1 text-sm font-semibold ${
                  level.highlight ? 'text-accent' : 'text-primary'
                }`}
              >
                {level.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

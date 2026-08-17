import type { ReactNode } from 'react';

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  children,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`max-w-[52ch] ${className}`}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold tracking-wide text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.015em] md:text-[2.125rem]">
        {title}
      </h2>
      {children}
    </div>
  );
}

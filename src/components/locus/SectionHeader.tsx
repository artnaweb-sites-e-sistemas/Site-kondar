import type { ReactNode } from 'react';

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  titleClassName?: string;
  children?: ReactNode;
};

export default function SectionHeader({
  eyebrow,
  title,
  titleClassName = 'text-2xl md:text-[2rem] font-semibold tracking-tight',
  children,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl md:mb-12">
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold tracking-wide text-primary-light">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={titleClassName}>{title}</h2>
      {children}
    </div>
  );
}

import React, { ReactNode } from 'react';

type SectionProps = {
  title: string;
  children: ReactNode;
};

export function Section({ title, children }: SectionProps) {
  return (
    <>
      <h2>{title}</h2>
      {children}
    </>
  );
}


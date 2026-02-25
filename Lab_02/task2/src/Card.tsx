import React, { ReactNode } from 'react';

type CardProps = {
  title: string;
  className?: string;
  children: ReactNode;
};

export function Card({ title, className = '', children }: CardProps) {
  const combinedClassName = ['card', className].filter(Boolean).join(' ');

  return (
    <article className={combinedClassName}>
      <h3>{title}</h3>
      {children}
    </article>
  );
}


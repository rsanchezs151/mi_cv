import { FC, ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export const Card: FC<CardProps> = ({ children, className }) => {
  console.log('Rendering Card with className:', className); // Debug: Verificar clase aplicada
  return <div className={`glass-panel ${className ?? ''}`}>{children}</div>;
};


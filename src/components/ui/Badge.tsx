import { FC, ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
  variant?: 'default' | 'primary';
  className?: string;
};

export const Badge: FC<BadgeProps> = ({ children, variant = 'default', className = '' }) => {
  if (variant === 'primary') {
    return <span className={`tag-pill ${className}`.trim()}>{children}</span>;
  }
  return <span className={`tag ${className}`.trim()}>{children}</span>;
};


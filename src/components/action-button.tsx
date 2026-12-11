import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';

type ActionButtonProps = Omit<ComponentProps<typeof Link>, 'children' | 'className'> & {
  children: ReactNode;
  className?: string;
};

export function ActionButton({ children, className = '', ...linkProps }: ActionButtonProps) {
  return (
    <Link {...linkProps} className={`outline-action ${className}`.trim()}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

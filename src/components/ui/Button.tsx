import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'dark' | 'outline' | 'outline-light' | 'light' | 'text' | 'text-light';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Show the trailing arrow glyph. */
  arrow?: boolean;
  /** Stretch to the full width of the parent. */
  block?: boolean;
}

type LinkProps = BaseProps & { to: string; href?: never; onClick?: () => void; type?: never; disabled?: never };
type AnchorProps = BaseProps & {
  href: string;
  to?: never;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};
type NativeButtonProps = BaseProps & {
  to?: never;
  href?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

export type ButtonProps = LinkProps | AnchorProps | NativeButtonProps;

const base =
  'group/btn inline-flex min-h-[48px] items-center justify-center gap-3 rounded-none font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ease-architectural disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-bronze px-7 text-ivory hover:bg-bronze-dark',
  dark: 'bg-ink px-7 text-ivory hover:bg-bronze-dark',
  light: 'bg-ivory px-7 text-ink hover:bg-sand',
  outline: 'border border-ink/30 px-7 text-ink hover:border-bronze hover:text-bronze-dark',
  'outline-light': 'border border-ivory/40 px-7 text-ivory hover:border-bronze hover:text-ivory hover:bg-bronze/15',
  text: 'min-h-[44px] px-0 text-ink hover:text-bronze-dark',
  'text-light': 'min-h-[44px] px-0 text-ivory hover:text-bronze',
};

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', className = '', arrow = false, block = false } = props;
  const isText = variant === 'text' || variant === 'text-light';
  const classes = `${base} ${variants[variant]} ${block ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      <span className={isText ? 'border-b border-current pb-1 transition-colors duration-500' : ''}>
        {children}
      </span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="h-4 w-4 shrink-0 transition-transform duration-500 ease-architectural group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const external = (props as AnchorProps).external;
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  const { type = 'button', disabled, onClick } = props as NativeButtonProps;
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

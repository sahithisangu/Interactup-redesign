import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  loading?: boolean;
};

type ActionProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
};

type LinkProps = SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

export type ButtonProps = ActionProps | LinkProps;

const styles: Record<Variant, string> = {
  primary: "bg-blue text-white shadow-[0_5px_0_#203ac0] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#203ac0] active:translate-y-1 active:shadow-none",
  secondary: "bg-yellow text-ink shadow-[0_5px_0_#d6aa25] hover:-translate-y-0.5",
  outline: "border-2 border-ink/20 bg-transparent text-ink hover:border-blue hover:text-blue",
  ghost: "bg-transparent text-ink hover:bg-ink/5"
};

export function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "", loading = false, ...rest } = props;
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue/30 disabled:pointer-events-none disabled:opacity-50 ${styles[variant]} ${className}`;

  if ("href" in props && props.href) {
    const linkProps = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
    return <Link href={props.href} className={classes} {...linkProps}>{children}</Link>;
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
    type={buttonProps.type ?? "button"}
    className={classes}
    disabled={loading || buttonProps.disabled}
    aria-busy={loading || undefined}
    {...buttonProps}
    >
      {loading && <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
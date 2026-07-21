import Link, { LinkProps } from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

export const buttonVariantClasses: Record<Variant, string> = {
  primary:
    "bg-sage-700 text-cream-50 shadow-sm shadow-ink-900/10 hover:bg-sage-800 hover:shadow-md hover:shadow-ink-900/15 focus-visible:ring-sage-600",
  secondary:
    "bg-transparent text-sage-800 border border-sage-400/70 hover:border-sage-600 hover:bg-cream-200/60 focus-visible:ring-sage-500",
  ghost:
    "bg-transparent text-sage-700 hover:bg-sage-100 focus-visible:ring-sage-500",
  danger:
    "bg-terracotta text-cream-50 hover:opacity-90 focus-visible:ring-terracotta",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${buttonVariantClasses[variant]} ${className}`;
}

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }
>(({ className = "", variant = "primary", ...props }, ref) => {
  return (
    <button ref={ref} className={buttonClasses(variant, className)} {...props} />
  );
});
Button.displayName = "Button";

export function ButtonLink({
  className = "",
  variant = "primary",
  ...props
}: LinkProps & AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

import Link, { LinkProps } from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

export const buttonVariantClasses: Record<Variant, string> = {
  primary:
    "bg-sage-700 text-cream-50 hover:bg-sage-800 focus-visible:ring-sage-600",
  secondary:
    "bg-cream-200 text-sage-800 border border-sage-300 hover:bg-cream-300 focus-visible:ring-sage-500",
  ghost:
    "bg-transparent text-sage-700 hover:bg-sage-100 focus-visible:ring-sage-500",
  danger:
    "bg-terracotta text-cream-50 hover:opacity-90 focus-visible:ring-terracotta",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:cursor-not-allowed disabled:opacity-50 ${buttonVariantClasses[variant]} ${className}`;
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

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger" | "shell";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-on-brand shadow-[0_8px_20px_rgba(13,148,136,0.24)] hover:bg-brand-strong active:scale-[0.98]",
  outline: "border border-line-strong bg-elevated text-ink hover:border-brand hover:bg-brand-soft/40 hover:text-brand-strong",
  ghost: "bg-transparent text-muted hover:bg-surface hover:text-ink",
  danger: "bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]",
  shell: "border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-xs",
  md: "h-10 px-4.5 text-sm",
  lg: "h-12 px-6 text-sm",
  icon: "h-10 w-10",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button className={buttonStyles(variant, size, className)} {...props} />;
}

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-200";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 dark:from-cyan-500 dark:to-violet-600",
    secondary:
      "border border-slate-300 bg-white/80 text-slate-900 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-cyan-500/60 dark:hover:bg-slate-800",
  };

  return <button className={`${baseStyles} ${variants[variant]}`}>{children}</button>;
}
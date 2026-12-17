type CtaButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
};

export function CtaButton({
  href = "#",
  children,
  className = "",
}: CtaButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-[2.125rem] items-center justify-center rounded-full bg-[var(--kato-gold)] px-[1.15rem] text-[0.78rem] font-semibold leading-none tracking-[0.01em] text-black transition duration-200 hover:bg-[var(--kato-gold-hover)] ${className}`}
    >
      {children}
    </a>
  );
}

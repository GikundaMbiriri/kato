import { CtaButton } from "./CtaButton";

export function CtaBar() {
  return (
    <div className="bg-[var(--kato-ink)]">
      <div className="kato-shell flex min-h-[3.35rem] flex-col items-start justify-center gap-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-[0.95rem] font-semibold leading-none text-white sm:text-[1.05rem]">
          Secure Your Spot Today
        </p>
        <div className="flex flex-wrap gap-2.5">
          <CtaButton href="#submit-profile">Submit Your Profile</CtaButton>
          <CtaButton href="#book-advertising">Book Advertising Space</CtaButton>
        </div>
      </div>
    </div>
  );
}

import { CtaButton } from "./CtaButton";

export function HelpCta() {
  return (
    <section className="bg-[var(--kato-help)]">
      <div className="kato-shell flex flex-col items-center px-4 py-12 text-center sm:py-14 lg:py-16">
        <h2 className="text-[1.65rem] font-semibold tracking-[-0.015em] text-white sm:text-[1.9rem] lg:text-[2.15rem]">
          Need some help?
        </h2>
        <p className="mt-4 max-w-[40rem] text-[0.95rem] font-normal leading-[1.55] text-white sm:mt-5 sm:text-[1.05rem] lg:text-[1.1rem]">
          We’re here to talk you through all you need to know about all of the
          opportunities available to promote your business through the KATO
          directory and ensure you meet your business goals.
        </p>
        <CtaButton
          href="#speak-to-sales"
          className="mt-7 h-[2.55rem] px-7 text-[0.88rem] sm:mt-8 sm:h-[2.7rem] sm:px-8 sm:text-[0.92rem]"
        >
          Speak to sales team
        </CtaButton>
      </div>
    </section>
  );
}

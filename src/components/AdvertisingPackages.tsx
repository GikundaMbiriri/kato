const packages = [
  {
    label: "For KATO Members:",
    body: "Depending on your membership category, you can showcase your brand through double-page profile features, full-page profiles, half-page or quarter-page adverts, and enhanced member listings.",
  },
  {
    label: "For Allied Partners & Service Providers:",
    body: "Non-competing industry players and affiliated suppliers can select from high-visibility premium placements and branded content integrated across key directory sections.",
  },
] as const;

export function AdvertisingPackages() {
  return (
    <section className="bg-[var(--kato-surface)]">
      <div className="kato-shell pb-12 pt-2 sm:pb-14 sm:pt-3 lg:pb-16 lg:pt-4">
        <div className="rounded-[1.25rem] border-2 border-[var(--kato-stats)] bg-white px-[1.35rem] py-[1.2rem] sm:rounded-[1.4rem] sm:px-6 sm:py-5 lg:px-[1.55rem] lg:py-[1.35rem]">
          <h2 className="text-[1.25rem] font-bold leading-tight tracking-[-0.015em] text-black sm:text-[1.35rem] lg:text-[1.4rem]">
            Flexible Advertising Packages
          </h2>

          <p className="mt-2 max-w-[52rem] text-[0.9rem] font-normal leading-[1.45] text-black sm:mt-2.5 sm:text-[0.95rem] lg:text-[0.98rem]">
            The KATO Directory offers tailored advertising options for both
            KATO members and non-competing tourism sector partners:
          </p>

          <ul className="mt-3 list-none space-y-2.5 sm:mt-3.5 sm:space-y-3">
            {packages.map((item) => (
              <li
                key={item.label}
                className="text-[0.88rem] leading-[1.45] sm:text-[0.93rem] lg:text-[0.95rem]"
              >
                <span className="font-bold text-[var(--kato-stats)]">
                  - {item.label}
                </span>{" "}
                <span className="font-normal text-black">{item.body}</span>
              </li>
            ))}
          </ul>

          <p className="mt-3.5 max-w-[48rem] text-[0.88rem] font-bold leading-[1.45] text-black sm:mt-4 sm:text-[0.93rem] lg:text-[0.95rem]">
            To explore full specifications, placement availability, and pricing,
            download the KATO Directory Advertising Rate Card below.
          </p>

          <a
            href="#download-rate-card"
            className="mt-3 inline-flex h-[2rem] items-center justify-center rounded-full bg-[var(--kato-magenta)] px-[1.15rem] text-[0.8rem] font-semibold tracking-[-0.01em] text-white transition hover:brightness-110 sm:mt-3.5 sm:h-[2.15rem] sm:px-5 sm:text-[0.84rem]"
          >
            Download now
          </a>
        </div>
      </div>
    </section>
  );
}

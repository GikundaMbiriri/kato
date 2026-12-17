type ProfileCard = {
  title: string;
  color: string;
  sizes?: readonly string[];
  body?: string;
  options?: readonly {
    label: string;
    detail: string;
    description: string;
    free?: boolean;
  }[];
  note?: string;
};

const profiles: readonly ProfileCard[] = [
  {
    title: "Corporate Members",
    color: "var(--kato-profile-pink)",
    sizes: ["Double-Page", "Full-Page"],
    body: "Full company profile, branding, contact details, and custom QR code linking directly to member profile/website.",
  },
  {
    title: "Category A & B Members",
    color: "var(--kato-profile-orange)",
    sizes: ["Full Page:", "Half Page"],
    body: "Detailed company profile, branding, contact details, and custom QR code alongside profile.",
  },
  {
    title: "Category C & D Members",
    color: "var(--kato-profile-green)",
    sizes: ["Half-Page", "Quarter Page"],
    body: "Structured company overview, specialization, logo, and contact details.",
  },
  {
    title: "Category E and Associate Members",
    color: "var(--kato-profile-blue)",
    options: [
      {
        label: "Option A",
        detail: "(Eighth Page):",
        description: "Indexed company listing, logo, and contact details.",
      },
      {
        label: "Option B",
        detail: "(10 Profiles per Page):",
        description:
          "Clean, indexed directory listing with logo and contact details.",
        free: true,
      },
    ],
    note: "KATO members from other categories (outside Category E and Associate Members) who are unable to take up a paid profile at this time may also select Option B.",
  },
];

export function MemberProfileOptions() {
  return (
    <section className="bg-white">
      <div className="kato-shell py-12 sm:py-14 lg:py-16">
        <h2 className="text-center text-[1.35rem] font-bold tracking-[-0.015em] text-[var(--kato-profile-title)] sm:text-[1.55rem] lg:text-[1.75rem]">
          KATO Member Profile Options
        </h2>

        <ul className="mt-8 grid list-none items-stretch gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-[1.15rem]">
          {profiles.map((profile) => (
            <li key={profile.title} className="flex min-w-0 flex-col">
              <article className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.15rem] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.12)]">
                <div
                  className="px-3 py-2.5 text-center text-[0.74rem] font-semibold leading-snug text-white sm:px-3.5 sm:text-[0.8rem] lg:min-h-[2.75rem] lg:text-[0.82rem]"
                  style={{ backgroundColor: profile.color }}
                >
                  <span className="flex h-full items-center justify-center">
                    {profile.title}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3.5 py-3.5 sm:px-4 sm:py-4">
                  {profile.sizes ? (
                    <>
                      <ul className="list-none space-y-0.5">
                        {profile.sizes.map((size) => (
                          <li
                            key={size}
                            className="text-[0.88rem] font-bold leading-snug sm:text-[0.92rem]"
                            style={{ color: profile.color }}
                          >
                            {size}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2.5 text-[0.78rem] font-normal leading-[1.45] text-[#222] sm:text-[0.82rem]">
                        {profile.body}
                      </p>
                    </>
                  ) : null}

                  {profile.options ? (
                    <div className="flex flex-col gap-3">
                      {profile.options.map((option) => (
                        <div key={option.label}>
                          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.84rem] leading-snug sm:text-[0.88rem]">
                            <span
                              className="font-bold"
                              style={{ color: profile.color }}
                            >
                              {option.label}
                            </span>
                            <span className="font-normal text-[#222]">
                              {option.detail}
                            </span>
                            {option.free ? (
                              <span className="inline-block -rotate-6 rounded-[0.2rem] bg-[var(--kato-profile-pink)] px-1.5 py-0.5 text-[0.62rem] font-bold tracking-wide text-white shadow-sm">
                                FREE
                              </span>
                            ) : null}
                          </p>
                          <p className="mt-1 text-[0.76rem] font-normal leading-[1.4] text-[#222] sm:text-[0.8rem]">
                            {option.description}
                          </p>
                        </div>
                      ))}
                      {profile.note ? (
                        <p className="mt-1 text-[0.68rem] font-normal leading-[1.4] text-[var(--kato-profile-alert)] sm:text-[0.72rem]">
                          {profile.note}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>

              <a
                href="#submit-profile"
                className="mt-4 inline-flex h-[2.15rem] w-full max-w-[11.5rem] items-center justify-center self-center rounded-full px-5 text-[0.82rem] font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition hover:brightness-110 sm:mt-5 sm:h-[2.25rem] sm:text-[0.86rem]"
                style={{ backgroundColor: profile.color }}
              >
                Submit Profile
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

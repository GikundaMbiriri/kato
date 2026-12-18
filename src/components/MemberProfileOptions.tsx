type ProfileCard = {
  title: string;
  color: string;
  eligibleMembers: string;
  pageSize: string;
  photosIncluded: string;
  packageIncludes: string;
};

const profiles: readonly ProfileCard[] = [
  {
    title: "CORPORATE MEMBERS",
    color: "var(--kato-profile-pink)",
    eligibleMembers: "Corporate Members",
    pageSize: "Double Page",
    photosIncluded: "Up to 6 high-resolution photos",
    packageIncludes:
      "Two-page branded business feature, detailed service offering, logo, full contact details, and a custom QR code linking directly to your member profile or website.",
  },
  {
    title: "CORPORATE, A & B MEMBERS",
    color: "var(--kato-profile-title)",
    eligibleMembers: "Corporate, Category A & B Members",
    pageSize: "Full Page",
    photosIncluded: "3 photos",
    packageIncludes:
      "Full-page branded business feature showcasing your services, company logo, contact details, and a custom QR code linking to your profile or website.",
  },
  {
    title: "A & B MEMBERS",
    color: "var(--kato-profile-orange)",
    eligibleMembers: "Category A & B Members",
    pageSize: "Half Page",
    photosIncluded: "2 photos",
    packageIncludes:
      "Detailed company profile, logo, contact details, and a custom QR code placed alongside your profile.",
  },
  {
    title: "CATEGORY C & D MEMBERS",
    color: "var(--kato-profile-green)",
    eligibleMembers: "Category C & D Members",
    pageSize: "Quarter Page",
    photosIncluded: "1 photo",
    packageIncludes:
      "Structured company overview highlighting your core specialization, logo, and contact details.",
  },
  {
    title: "E & Associate Members",
    color: "var(--kato-profile-blue)",
    eligibleMembers: "Category E & Associate Members",
    pageSize: "Eighth Page",
    photosIncluded: "0",
    packageIncludes:
      "Summarized company overview, logo, and contact details.",
  },
  {
    title: "LISTING",
    color: "#111111",
    eligibleMembers:
      "All Members (Category E, Associates & members without an ad budget)",
    pageSize: "Standard Listing",
    photosIncluded: "0",
    packageIncludes:
      "Indexed directory listing with your company name, logo, and contact details.",
  },
];

export function MemberProfileOptions() {
  return (
    <section className="bg-white">
      <div className="kato-shell py-12 sm:py-14 lg:py-16">
        <h2 className="text-center text-[1.35rem] font-bold tracking-[-0.015em] text-[var(--kato-profile-title)] sm:text-[1.55rem] lg:text-[1.75rem]">
          KATO Member Profile Options
        </h2>

        <ul className="mt-8 grid list-none items-stretch gap-6 sm:mt-9 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {profiles.map((profile) => (
            <li key={profile.title} className="flex min-w-0 flex-col">
              <article className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.15rem] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.12)]">
                <div
                  className="px-4 py-3 text-center text-[0.78rem] font-semibold leading-snug tracking-[0.01em] text-white sm:text-[0.84rem] lg:min-h-[2.85rem]"
                  style={{ backgroundColor: profile.color }}
                >
                  <span className="flex h-full items-center justify-center">
                    {profile.title}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-2.5 px-4 py-4 text-[0.8rem] leading-[1.45] text-[#222] sm:px-5 sm:py-5 sm:text-[0.84rem]">
                  <dl className="space-y-1.5">
                    <div>
                      <dt
                        className="inline font-bold"
                        style={{ color: profile.color }}
                      >
                        Eligible Members:{" "}
                      </dt>
                      <dd className="inline">{profile.eligibleMembers}</dd>
                    </div>
                    <div>
                      <dt
                        className="inline font-bold"
                        style={{ color: profile.color }}
                      >
                        Page Size:{" "}
                      </dt>
                      <dd className="inline font-semibold text-[#111]">
                        {profile.pageSize}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="inline font-bold"
                        style={{ color: profile.color }}
                      >
                        Photos Included:{" "}
                      </dt>
                      <dd className="inline">{profile.photosIncluded}</dd>
                    </div>
                  </dl>

                  <div className="mt-1 border-t border-black/10 pt-2.5">
                    <p
                      className="text-[0.82rem] font-bold sm:text-[0.86rem]"
                      style={{ color: profile.color }}
                    >
                      Package Includes
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-[1.5] text-[#222] sm:text-[0.82rem]">
                      {profile.packageIncludes}
                    </p>
                  </div>
                </div>
              </article>

              <a
                href="/submit-profile"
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

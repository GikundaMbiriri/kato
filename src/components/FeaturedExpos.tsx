import Image from "next/image";

type ExpoLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  href?: string;
};

const logos: readonly ExpoLogo[] = [
  {
    src: "/logos/expo-wtm.png",
    alt: "WTM London",
    width: 1042,
    height: 374,
    href: "https://www.wtm.com/london/en-gb.html",
  },
  {
    src: "/logos/WTM_logo-africa.png",
    alt: "WTM Africa",
    width: 1847,
    height: 681,
    href: "https://www.wtm.com/africa/en-gb.html",
  },
  {
    src: "/logos/expo-indaba.png",
    alt: "Africa's Travel Indaba",
    width: 2176,
    height: 1182,
  },
  {
    src: "/logos/expo-atm.png",
    alt: "ATM Dubai",
    width: 716,
    height: 280,
    href: "https://www.wtm.com/atm/en-gb.html",
  },
  {
    src: "/logos/expo-fitur.png",
    alt: "FITUR",
    width: 407,
    height: 131,
    href: "https://www.ifema.es/en/fitur",
  },
  {
    src: "/logos/expo-itb.png",
    alt: "ITB Berlin",
    width: 798,
    height: 320,
    href: "https://www.itb.com/en",
  },
  {
    src: "/logos/expo-otm.png",
    alt: "OTM",
    width: 500,
    height: 180,
    href: "https://otm.co.in/",
  },
  {
    src: "/logos/expo-magical-kenya.png",
    alt: "Kenya Tourism Board",
    width: 91,
    height: 75,
  },
  {
    src: "/logos/expo-mkte.png",
    alt: "Magical Kenya Travel Expo",
    width: 147,
    height: 75,
    href: "https://mkte.co.ke/",
  },
  {
    src: "/logos/KILIFAIR-Logo-Full-Tanzania.png",
    alt: "KILIFAIR Tanzania International Tourism Fair",
    width: 1064,
    height: 483,
    href: "https://kilifair-tanzania.com/",
  },
  {
    src: "/logos/expo-poate.png",
    alt: "Pearl of Africa Tourism Expo",
    width: 2776,
    height: 1153,
    href: "https://poatemag.com/",
  },
];

export function FeaturedExpos() {
  return (
    <section className="overflow-hidden border-y border-[#d0d0d0] bg-white py-10 sm:py-12 lg:py-[3.25rem]">
      <div className="kato-shell">
        <h2 className="mx-auto max-w-none text-center text-[1.05rem] font-semibold tracking-[-0.01em] text-[#2a2a2a] sm:text-[1.2rem] lg:text-[1.35rem]">
          Featured at Leading International Travel Expos
        </h2>
      </div>

      <div className="mt-8 w-full overflow-hidden sm:mt-9 lg:mt-10">
        <div className="animate-expo-marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 list-none items-center gap-10 pr-10 sm:gap-12 sm:pr-12 lg:gap-14 lg:pr-14"
            >
              {logos.map((logo) => {
                const img = (
                  <Image
                    src={logo.src}
                    alt={dup === 0 ? logo.alt : ""}
                    width={logo.width}
                    height={logo.height}
                    className="h-9 w-auto max-h-11 object-contain object-center sm:h-10 sm:max-h-12 lg:h-12 lg:max-h-[3.25rem]"
                  />
                );

                return (
                  <li
                    key={`${dup}-${logo.alt}`}
                    className="flex shrink-0 items-center justify-center"
                  >
                    {logo.href ? (
                      <a
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={dup === 0 ? logo.alt : undefined}
                        tabIndex={dup === 1 ? -1 : undefined}
                        className="inline-flex items-center justify-center transition-opacity hover:opacity-80"
                      >
                        {img}
                      </a>
                    ) : (
                      img
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

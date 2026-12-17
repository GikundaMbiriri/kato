import Image from "next/image";

const logos = [
  {
    src: "/logos/expo-wtm.png",
    alt: "WTM London",
    width: 1042,
    height: 374,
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
  },
  {
    src: "/logos/expo-fitur.png",
    alt: "Fitur",
    width: 407,
    height: 131,
  },
  {
    src: "/logos/expo-itb.png",
    alt: "ITB Berlin",
    width: 798,
    height: 320,
  },
  {
    src: "/logos/expo-otm.png",
    alt: "OTM",
    width: 500,
    height: 180,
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
  },
  {
    src: "/logos/expo-karibu.png",
    alt: "Karibu Kilifair",
    width: 439,
    height: 41,
  },
  {
    src: "/logos/expo-poate.png",
    alt: "Pearl of Africa Tourism Expo",
    width: 2776,
    height: 1153,
  },
] as const;

export function FeaturedExpos() {
  return (
    <section className="border-y border-[#d0d0d0] bg-white">
      <div className="kato-shell py-10 sm:py-12 lg:py-[3.25rem]">
        <h2 className="mx-auto max-w-none text-center text-[1.05rem] font-semibold tracking-[-0.01em] text-[#2a2a2a] sm:text-[1.2rem] lg:text-[1.35rem]">
          Featured at Leading International Travel Expos
        </h2>

        <ul className="mt-8 grid list-none grid-cols-2 items-center gap-x-4 gap-y-6 sm:mt-9 sm:grid-cols-5 sm:gap-x-3 lg:mt-10 lg:grid-cols-10 lg:gap-x-2 xl:gap-x-3">
          {logos.map((logo) => (
            <li
              key={logo.alt}
              className="flex min-w-0 items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-9 w-full max-h-11 object-contain object-center sm:h-10 sm:max-h-12 lg:h-11 lg:max-h-[3.25rem]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";

const features = [
  {
    title: "Voices of Vision",
    subtitle: "Leadership Perspectives & Executive Profiles",
    image: "/images/inside-voices.jpg",
    alt: "Rebecca Miano portrait with Kenyan flag",
    body: "Opening reflections from the stewards shaping the future of East African travel, alongside intimate profiles of the leaders at the helm.",
  },
  {
    title: "Magical Kenya",
    image: "/images/inside-magical-kenya.jpg",
    alt: "Safari vehicle and elephants with Mount Kilimanjaro",
    body: "Step into the birthplace of the classic safari—a realm of sweeping golden savannas, dramatic escarpments, and untamed beauty that continues to stir the modern traveler’s imagination.",
  },
  {
    title: "Reasons to Love Kenya",
    image: "/images/inside-reasons.jpg",
    alt: "Gourmet lobster dish served outdoors",
    body: "An essential curation for travelers seeking journeys defined by depth, authenticity, and an enduring sense of wonder.",
  },
  {
    title: "Wild by Design",
    image: "/images/inside-wild.jpg",
    alt: "Lioness and cub nuzzling in the savanna",
    body: "How Kenya is redefining high-craft adventure—pairing raw, elemental wilderness with intentional, boundary-pushing exploration.",
  },
  {
    title: "Salt, Spice, & Soul",
    image: "/images/inside-coast.jpg",
    alt: "Coastal resort pool and dining setup at dusk",
    body: "Discover the quiet allure of Kenya’s Indian Ocean coast, where centuries of maritime heritage meet barefoot luxury along sun-drenched shores.",
  },
  {
    title: "Timeless Traditions",
    image: "/images/inside-traditions.jpg",
    alt: "Traditional beaded jewelry and hands clasped together",
    body: "An invitation for discerning travelers to move beyond mere observation and engage meaningfully with the living heritage, artistry, and communities that form Kenya’s cultural tapestry.",
  },
  {
    title: "KATO Member Profiles",
    image: "/images/inside-members.jpg",
    alt: "Leopard near a safari vehicle in tall grass",
    body: "A curated index of Kenya's most trusted outfitters and hospitality visionaries, featuring vetted Corporate Partners, Associate Members, and Category A through E tour operators.",
  },
  {
    title: "Curated Itineraries",
    image: "/images/inside-itineraries.jpg",
    alt: "Cheetah grooming its cub in the grass",
    body: "Thoughtfully paced, ready-to-embark three-day journeys designed to immerse travelers in the very best of the destination.",
  },
] as const;

export function InsideDirectory() {
  return (
    <section className="bg-[var(--kato-surface)]">
      <div className="kato-shell pb-14 pt-4 sm:pb-16 sm:pt-6 lg:pb-20 lg:pt-8">
        <h2 className="text-center text-[1.45rem] font-semibold tracking-[-0.015em] text-[#1a1a1a] sm:text-[1.7rem] lg:text-[1.95rem]">
          Inside the KATO Directory
        </h2>

        <ul className="mt-8 grid list-none gap-x-3 gap-y-10 sm:mt-9 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-11 lg:mt-10 lg:grid-cols-4 lg:gap-x-3.5 lg:gap-y-12">
          {features.map((feature) => (
            <li key={feature.title} className="flex min-w-0 flex-col">
              <div className="relative aspect-[17/12] w-full overflow-hidden bg-[#d8d8d8]">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="mt-3 text-[1.02rem] font-bold leading-snug tracking-[-0.01em] text-[#1a1a1a] sm:mt-3.5 sm:text-[1.08rem] lg:text-[1.12rem]">
                {feature.title}
              </h3>
              {"subtitle" in feature && feature.subtitle ? (
                <p className="mt-1 text-[0.82rem] font-normal italic leading-snug text-[#1a1a1a] sm:text-[0.86rem]">
                  {feature.subtitle}
                </p>
              ) : null}
              <p className="mt-2 text-[0.82rem] font-normal leading-[1.5] text-[#222] sm:mt-2.5 sm:text-[0.86rem] lg:text-[0.88rem]">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";

const reasons = [
  {
    title: "Unmatched Industry Reach",
    image: "/images/why-reach.jpg",
    alt: "Crowded WTM trade show hall",
    body: "Promoted across our website, newsletters, social media channels, and major international trade expos, the KATO Directory delivers a combined reach of over 100,000 industry professionals. Advertising with us puts your brand directly in front of a diverse, high-intent audience of tour operators, hoteliers, and travel trade partners at competitive rates.",
  },
  {
    title: "Access to Decision-Makers",
    image: "/images/why-decision-makers.jpg",
    alt: "International travel expo floor with Europe and Bulgaria stands",
    body: "Our membership network represents over 400 leading licensed tour operators and allied hospitality partners across Kenya. Securing placement in the KATO Directory connects you directly with the country's most influential buyers and decision-makers, allowing you to showcase your brand to a highly targeted market.",
  },
  {
    title: "The Mark of Quality Tourism",
    image: "/images/why-quality.jpg",
    alt: "Outdoor spa treatment overlooking the Kenyan savannah",
    body: "For 48 years, the Kenya Association of Tour Operators (KATO) has stood as the country's trusted benchmark for credibility, quality, and service excellence. We guide global travelers and trade partners toward reliable suppliers through verified industry references. Advertising in the KATO Directory aligns your brand with nearly five decades of industry trust—positioning your business as a premier, credible leader in Kenyan tourism.",
  },
] as const;

export function WhyAdvertise() {
  return (
    <section className="bg-[var(--kato-surface)]">
      <div className="kato-shell py-12 sm:py-14 lg:py-16">
        <h2 className="text-center text-[1.55rem] font-semibold tracking-[-0.015em] text-[#1a1a1a] sm:text-[1.85rem] lg:text-[2.15rem]">
          Why Advertise in the KATO Directory?
        </h2>

        <ul className="mt-9 grid list-none gap-10 sm:mt-11 sm:gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-x-8 xl:gap-x-10">
          {reasons.map((reason) => (
            <li key={reason.title} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden bg-[#d8d8d8]">
                <Image
                  src={reason.image}
                  alt={reason.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <h3 className="mt-5 text-[1.15rem] font-bold leading-snug tracking-[-0.01em] text-[#1a1a1a] sm:mt-6 sm:text-[1.25rem] lg:text-[1.35rem]">
                {reason.title}
              </h3>
              <p className="mt-3 text-[0.88rem] font-normal leading-[1.55] text-[#222] sm:mt-3.5 sm:text-[0.92rem] lg:text-[0.95rem]">
                {reason.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

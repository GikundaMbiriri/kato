import Image from "next/image";

const stats = [
  { value: "400+", label: "KATO members" },
  { value: "10,000", label: "Print copies" },
  { value: "50+", label: "Travel expos" },
  { value: "100,000+", label: "Readership" },
] as const;

export function ShowcaseNumbers() {
  return (
    <section>
      {/* Showcase banner */}
      <div className="relative isolate min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[34rem] xl:min-h-[36rem]">
        <Image
          src="/images/giraffe-safari.jpg"
          alt="Giraffes and a safari vehicle on a Kenyan savanna road"
          fill
          className="object-cover object-[center_45%]"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent" />

        <div className="kato-shell relative flex min-h-[22rem] items-center py-14 sm:min-h-[28rem] lg:min-h-[34rem] lg:py-20 xl:min-h-[36rem]">
          <p className="max-w-[21rem] text-[1.55rem] font-medium leading-[1.2] tracking-[-0.015em] text-white sm:max-w-[26rem] sm:text-[1.85rem] lg:max-w-[28.5rem] lg:text-[2.15rem]">
            Showcase your product in the KATO directory and reach our targeted
            audience of buyers and decision makers!
          </p>
        </div>
      </div>

      {/* By the numbers heading */}
      <div className="bg-white">
        <div className="kato-shell py-5 sm:py-6">
          <h2 className="text-center text-[1.35rem] font-bold tracking-[-0.01em] text-[#2a2a2a] sm:text-[1.5rem] lg:text-[1.65rem]">
            By the numbers
          </h2>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-[var(--kato-stats)]">
        <div className="kato-shell grid grid-cols-2 gap-y-7 py-7 sm:py-8 lg:grid-cols-4 lg:gap-0 lg:py-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center text-center text-white"
            >
              <p className="text-[2.25rem] font-bold leading-none tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3.15rem]">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[0.88rem] font-normal leading-none text-white sm:mt-3 sm:text-[0.95rem]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { CtaButton } from "./CtaButton";

function BookMockup({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Image
        src="/images/kato-directory-mockup.png"
        alt="KATO Directory 2027–2028 book cover"
        width={560}
        height={620}
        className="h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.42)]"
        priority
      />
    </div>
  );
}

export function LandingMain() {
  return (
    <section className="relative overflow-x-clip bg-[var(--kato-surface)]">
      {/* Desktop absolute book spanning hero + intro */}
      <div className="pointer-events-none absolute inset-x-0 top-[1.1rem] z-20 hidden lg:block">
        <div className="kato-shell flex justify-end">
          <BookMockup className="animate-float-in w-[min(48%,30.5rem)]" />
        </div>
      </div>

      {/* Sunset hero band */}
      <div className="relative isolate min-h-[21rem] overflow-hidden sm:min-h-[23rem] lg:min-h-[27.5rem]">
        <Image
          src="/images/kato-sunset.jpg"
          alt="Kenyan savanna at sunset"
          fill
          priority
          className="object-cover object-[68%_40%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />

        <div className="kato-shell relative">
          <div className="animate-fade-up max-w-[32rem] py-9 text-white sm:py-11 lg:w-[52%] lg:max-w-[32.5rem] lg:py-[3.35rem]">
            <h1 className="text-[1.65rem] font-bold leading-[1.12] tracking-[-0.01em] sm:text-[2rem] lg:text-[2.25rem]">
              Connecting the world to Kenya and Kenya to the world
            </h1>
            <p className="mt-4 text-[0.88rem] leading-[1.55] text-white/95 sm:text-[0.94rem] lg:mt-[1.15rem] lg:text-[0.95rem]">
              <strong className="font-bold">
                The Kenya Association of Tour Operators (KATO) Directory
              </strong>{" "}
              is the official publication for Kenya&apos;s travel sector,
              offering KATO members and sector advertisers a high-impact
              platform to connect directly with international buyers and
              industry leaders
            </p>
          </div>
        </div>
      </div>

      {/* Mobile / tablet book between hero and intro */}
      <div className="relative z-10 -mt-8 flex justify-center px-[var(--kato-gutter)] pb-2 lg:hidden">
        <BookMockup className="animate-float-in w-[min(100%,20rem)] sm:w-[min(100%,22.5rem)]" />
      </div>

      {/* Intro band */}
      <div className="relative z-0">
        <div className="kato-shell">
          <div className="max-w-[32rem] py-8 sm:py-9 lg:w-[52%] lg:max-w-[32.5rem] lg:pb-14 lg:pt-11">
            <p className="text-[0.88rem] leading-[1.55] text-black sm:text-[0.94rem] lg:text-[0.95rem]">
              As the definitive resource for travel trade professionals,
              visitors, and global media, the directory features in-depth
              showcases on Magical Kenya alongside comprehensive profiles of
              KATO members and affiliated partners—ensuring stakeholders have
              access to accurate, up-to-date market intelligence.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
              <CtaButton href="#submit-profile">Submit Your Profile</CtaButton>
              <CtaButton href="#book-advertising">
                Book Advertising Space
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

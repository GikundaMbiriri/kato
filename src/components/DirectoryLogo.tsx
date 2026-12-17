import Image from "next/image";
import { cabinCondensed, yellowtail } from "@/app/fonts";

type DirectoryLogoProps = {
  className?: string;
};

export function DirectoryLogo({ className = "" }: DirectoryLogoProps) {
  return (
    <div className={`flex flex-col items-start leading-none ${className}`}>
      <div className="flex items-center gap-1">
        <Image
          src="/logos/kato-buffalo.png"
          alt=""
          width={72}
          height={58}
          className="h-[3.15rem] w-auto shrink-0"
          priority
        />
        <div className="min-w-0 pt-0.5">
          <p
            aria-label="KATO"
            className="flex items-center text-[1.65rem] font-bold leading-none tracking-[0.01em] text-[var(--kato-green)]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            <span aria-hidden="true">KAT</span>
            <span
              aria-hidden="true"
              className="relative mx-[0.03em] inline-flex h-[0.7em] w-[0.7em] shrink-0 items-center justify-center rounded-full border-[1.5px] border-black"
              style={{
                background:
                  "linear-gradient(135deg, #c8102e 0 46%, #111 46% 54%, #1b7a3d 54% 100%)",
              }}
            />
          </p>
          <p className="mt-[0.2rem] text-[0.45rem] font-bold uppercase leading-[1.1] tracking-[0.04em] text-[var(--kato-green)]">
            Kenya Association of
            <br />
            <span className="inline-block border-b border-[var(--kato-green)] pb-px text-[0.48rem]">
              Tour Operators
            </span>
          </p>
        </div>
      </div>

      {/* DIRECTORY aligns under the wordmark column, not the buffalo */}
      <div className="ml-[3.55rem] mt-[0.45rem] flex w-[8.15rem] flex-col items-center">
        <p
          className={`${cabinCondensed.className} w-full text-[2.05rem] font-bold uppercase leading-none tracking-[0.04em] text-black`}
        >
          Directory
        </p>
        <p
          className={`${yellowtail.className} mt-[0.12rem] border-b border-[var(--kato-red)] pb-[1px] text-[1.3rem] leading-none text-[var(--kato-red)]`}
        >
          2027 - 2028
        </p>
      </div>
    </div>
  );
}

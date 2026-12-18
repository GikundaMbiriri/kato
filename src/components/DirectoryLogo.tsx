import Image from "next/image";

type DirectoryLogoProps = {
  className?: string;
};

export function DirectoryLogo({ className = "" }: DirectoryLogoProps) {
  return (
    <Image
      src="/logos/KATO Directory Logo.png"
      alt="KATO Kenya Association of Tour Operators Directory 2027 - 2028"
      width={1479}
      height={770}
      priority
      className={`h-auto w-[11.5rem] object-contain sm:w-[12.75rem] ${className}`}
    />
  );
}

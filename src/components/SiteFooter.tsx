import Image from "next/image";

const policyLinks = [
  { label: "Contact us", href: "#contact" },
  { label: "Advertising terms & conditions", href: "#advertising-terms" },
  { label: "Privacy statement", href: "#privacy" },
  { label: "Cookies policy", href: "#cookies" },
  { label: "Competition terms & conditions", href: "#competition-terms" },
] as const;

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <path d="M14 8.2h2.1V5H14c-2.3 0-3.8 1.4-3.8 3.9V11H8v3.2h2.2V22h3.3v-7.8H16l.5-3.2h-2.8V9.3c0-.7.2-1.1.8-1.1z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <path d="M6.7 9.3H3.9V20h2.8V9.3zM5.3 4C4.3 4 3.5 4.8 3.5 5.8S4.3 7.6 5.3 7.6 7.1 6.8 7.1 5.8 6.3 4 5.3 4zM20.1 12.2c0-2.4-1.3-4-3.9-4-1.3 0-2.2.6-2.7 1.4h-.1V9.3h-2.7V20h2.8v-5.4c0-1.4.3-2.8 2-2.8 1.7 0 1.8 1.6 1.8 2.9V20h2.8v-7.8z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <path d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.9-8.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.5c-2.3 0-2.6 0-3.5.1-2.2.1-3.4 1.3-3.5 3.5-.1.9-.1 1.2-.1 3.5s0 2.6.1 3.5c.1 2.2 1.3 3.4 3.5 3.5.9.1 1.2.1 3.5.1s2.6 0 3.5-.1c2.2-.1 3.4-1.3 3.5-3.5.1-.9.1-1.2.1-3.5s0-2.6-.1-3.5c-.1-2.2-1.3-3.4-3.5-3.5-.9-.1-1.2-.1-3.5-.1zm0 1.6c2.2 0 2.5 0 3.4.1 1.6.1 2.4.9 2.5 2.5.1.9.1 1.1.1 3.3s0 2.5-.1 3.4c-.1 1.6-.9 2.4-2.5 2.5-.9.1-1.1.1-3.4.1s-2.5 0-3.4-.1c-1.6-.1-2.4-.9-2.5-2.5-.1-.9-.1-1.1-.1-3.4s0-2.5.1-3.4c.1-1.6.9-2.4 2.5-2.5.9 0 1.2-.1 3.4-.1z" />
    ),
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: (
      <path d="M16.7 4H19l-5.7 6.5L20 20h-5.2l-4-5.3L6.2 20H4l6.1-7L4.2 4H9.5l3.6 4.8L16.7 4zm-1.1 14.4h1.4L8.5 5.5H7l8.6 12.9z" />
    ),
  },
] as const;

export function SiteFooter() {
  return (
    <footer>
      <div className="bg-[var(--kato-footer)]">
        <div className="kato-shell grid gap-10 py-10 sm:grid-cols-2 sm:gap-8 sm:py-12 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0 lg:py-14">
          <div className="flex flex-col">
            <Image
              src="/logos/cmg-africa.png"
              alt="CMG Africa"
              width={148}
              height={70}
              className="h-auto w-[7.25rem] object-contain object-left"
            />
            <ul className="mt-5 list-none space-y-1.5">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.78rem] font-normal leading-snug text-[#6b6b6b] transition hover:text-[#333] hover:underline sm:text-[0.8rem]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex list-none items-center gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-7 w-7 items-center justify-center text-[#222] transition hover:opacity-70"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      {social.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.92rem] font-bold text-[#555] sm:text-[0.95rem]">
              Publisher
            </h3>
            <p className="mt-3 text-[0.8rem] font-semibold text-[#666] sm:text-[0.82rem]">
              General &amp; Sales
            </p>
            <p className="mt-1.5 text-[0.78rem] leading-[1.45] text-[#6b6b6b] sm:text-[0.8rem]">
              t.{" "}
              <a href="tel:+254114776383" className="hover:underline">
                +254 (0) 114 776 383
              </a>
            </p>
            <p className="mt-0.5 text-[0.78rem] leading-[1.45] sm:text-[0.8rem]">
              e.{" "}
              <a
                href="mailto:sales@cmgafricagroup.com"
                className="font-medium text-[var(--kato-cmg)] hover:underline"
              >
                sales@cmgafricagroup.com
              </a>
            </p>
            <p className="mt-4 text-[0.8rem] font-semibold text-[#666] sm:text-[0.82rem]">
              Editorial
            </p>
            <p className="mt-1.5 text-[0.78rem] leading-[1.45] sm:text-[0.8rem]">
              e.{" "}
              <a
                href="mailto:editorial@cmgafricagroup.com"
                className="font-medium text-[var(--kato-cmg)] hover:underline"
              >
                editorial@cmgafricagroup.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-[0.92rem] font-bold text-[#555] sm:text-[0.95rem]">
              Address
            </h3>
            <address className="mt-3 not-italic text-[0.78rem] leading-[1.55] text-[#6b6b6b] sm:text-[0.8rem]">
              CMG Proximity Limited
              <br />
              TuWork Park
              <br />
              Orenguorone Road, Lavington
              <br />
              P.O. Box 722 00200
              <br />
              Nairobi
              <br />
              Kenya
            </address>
          </div>

          <div>
            <Image
              src="/logos/kato-bonded.png"
              alt="KATO Bonded"
              width={200}
              height={68}
              className="h-auto w-[10.5rem] object-contain object-left sm:w-[11.5rem]"
            />
            <address className="mt-4 not-italic text-[0.78rem] leading-[1.55] text-[#6b6b6b] sm:text-[0.8rem]">
              KATO Place,
              <br />
              (Opposite Shelter Afrique Centre)
              <br />
              Upper Hill
              <br />
              Nairobi
              <br />
              Kenya
            </address>
          </div>
        </div>
      </div>

      <div className="bg-[var(--kato-footer-bar)]">
        <div className="kato-shell py-2.5 sm:py-3">
          <p className="text-[0.72rem] font-normal text-white/90 sm:text-[0.76rem]">
            Copyright 2026 | CMG Proximity. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

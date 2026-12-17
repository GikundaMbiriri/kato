import { DirectoryLogo } from "./DirectoryLogo";

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="mt-[0.15rem] h-3 w-3 shrink-0 fill-current"
    >
      <path d="M6.6 10.8c1.5 3 3.9 5.4 6.9 6.9l2.3-2.3c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="mt-[0.15rem] h-3 w-3 shrink-0 fill-current"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-[var(--kato-surface)]">
      <div className="kato-shell flex flex-col gap-5 py-4 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <a href="/" aria-label="KATO Directory home" className="shrink-0">
          <DirectoryLogo />
        </a>

        <div className="flex flex-col gap-[0.45rem] text-[0.78rem] leading-[1.25] text-black lg:items-end lg:text-right">
          <p className="flex items-start gap-2 lg:justify-end">
            <PhoneIcon />
            <span>
              +254 722 434 845 / +254 713 762 076{" "}
              <span className="whitespace-nowrap">(KATO)</span>
            </span>
          </p>
          <p className="flex items-start gap-2 lg:justify-end">
            <PhoneIcon />
            <span>
              +254 114 776 383{" "}
              <span className="whitespace-nowrap">(Publisher)</span>
            </span>
          </p>
          <p className="flex items-start gap-2 lg:justify-end">
            <MailIcon />
            <span>
              <a
                href="mailto:info@katokenya.org"
                className="text-[var(--kato-red)] transition hover:underline"
              >
                info@katokenya.org
              </a>
              {" / "}
              <a
                href="mailto:sales@katodirectory.com"
                className="text-[var(--kato-red)] transition hover:underline"
              >
                sales@katodirectory.com
              </a>
            </span>
          </p>
        </div>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import { AdvertBookingForm } from "@/components/AdvertBookingForm";
import { CtaBar } from "@/components/CtaBar";
import { HelpCta } from "@/components/HelpCta";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Advert Booking Form | KATO Directory 2027–2028",
  description:
    "Book advertising space in the official KATO Directory 2027–2028.",
};

export default function BookAdvertisingPage() {
  return (
    <>
      <SiteHeader />
      <CtaBar />
      <main>
        <AdvertBookingForm />
        <HelpCta />
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { CtaBar } from "@/components/CtaBar";
import { HelpCta } from "@/components/HelpCta";
import { InquiryForm } from "@/components/InquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Inquiry Form | KATO Directory 2027–2028",
  description:
    "Speak to the KATO Directory sales team about advertising, member profiles, or other opportunities.",
};

export default function SpeakToSalesPage() {
  return (
    <>
      <SiteHeader />
      <CtaBar />
      <main>
        <InquiryForm />
        <HelpCta />
      </main>
      <SiteFooter />
    </>
  );
}

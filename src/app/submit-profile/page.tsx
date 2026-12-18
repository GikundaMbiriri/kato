import type { Metadata } from "next";
import { CtaBar } from "@/components/CtaBar";
import { HelpCta } from "@/components/HelpCta";
import { MemberProfileForm } from "@/components/MemberProfileForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "KATO Members Profile Form | KATO Directory 2027–2028",
  description:
    "Submit your KATO member profile for the official KATO Directory 2027–2028.",
};

export default function SubmitProfilePage() {
  return (
    <>
      <SiteHeader />
      <CtaBar />
      <main>
        <MemberProfileForm />
        <HelpCta />
      </main>
      <SiteFooter />
    </>
  );
}

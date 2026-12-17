import { AdvertisingPackages } from "@/components/AdvertisingPackages";
import { CtaBar } from "@/components/CtaBar";
import { FeaturedExpos } from "@/components/FeaturedExpos";
import { HelpCta } from "@/components/HelpCta";
import { InsideDirectory } from "@/components/InsideDirectory";
import { LandingMain } from "@/components/LandingMain";
import { MemberProfileOptions } from "@/components/MemberProfileOptions";
import { ShowcaseNumbers } from "@/components/ShowcaseNumbers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhyAdvertise } from "@/components/WhyAdvertise";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <CtaBar />
      <main>
        <LandingMain />
        <FeaturedExpos />
        <ShowcaseNumbers />
        <WhyAdvertise />
        <AdvertisingPackages />
        <InsideDirectory />
        <MemberProfileOptions />
        <HelpCta />
      </main>
      <SiteFooter />
    </>
  );
}

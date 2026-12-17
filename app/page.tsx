import { Faq } from "@/components/Faq";
import { FeaturedModels } from "@/components/FeaturedModels";
import {
  About,
  ContactCta,
  Features,
  Hero,
  HowItWorks,
  InstagramSection,
  QuoteBand,
  Testimonials,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturedModels />
      <About />
      <HowItWorks />
      <QuoteBand />
      <Testimonials />
      <InstagramSection />
      <Faq />
      <ContactCta />
    </>
  );
}

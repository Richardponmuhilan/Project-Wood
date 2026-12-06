import { HeroSection } from '../components/sections/HeroSection';
import { BrandIntroSection } from '../components/sections/BrandIntroSection';
import { ServicesPreviewSection } from '../components/sections/ServicesPreviewSection';
import { FeaturedProjectsSection } from '../components/sections/FeaturedProjectsSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta({
    title: 'Modular Kitchens & Interior Design in Tiruchirappalli',
    description:
      'Yahweh Kitchens & Interiors designs modular kitchens, complete home interiors, living rooms, bedrooms, wardrobes and commercial spaces in Tiruchirappalli, Tamil Nadu.',
    path: '/',
  });

  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ServicesPreviewSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}

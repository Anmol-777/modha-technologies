import {
  AwardsSection,
  FeaturesSection,
  HeroSection,
  TestimonialsSection,
  VideoSection,
} from "@/components/HomeSections";

export const metadata = {
  title: "Modha Technologies - Innovations for handloom weavers",
  description:
    "Modha Technologies designs simple, affordable innovations that reduce physical strain and improve efficiency for handloom weavers across India.",
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <VideoSection />
      <TestimonialsSection />
      <AwardsSection />
    </main>
  );
}

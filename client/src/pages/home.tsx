import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PhilosophySection from "@/components/philosophy-section";
import FeaturesSection from "@/components/features-section";
import CodeExamplesSection from "@/components/code-examples-section";
import ApiDocumentationSection from "@/components/api-documentation-section";
import FileExtensionsSection from "@/components/file-extensions-section";
import GettingStartedSection from "@/components/getting-started-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="font-body text-stone-800 bg-stone-50 antialiased">
      <Navigation />
      <HeroSection />
      <PhilosophySection />
      <FeaturesSection />
      <CodeExamplesSection />
      <ApiDocumentationSection />
      <FileExtensionsSection />
      <GettingStartedSection />
      <Footer />
    </div>
  );
}

import Navbar from "@/components/landing-page/Navbar";
import Hero from "@/components/landing-page/Hero";
import TrustStatement from "@/components/landing-page/TrustStatement";
import Stats from "@/components/landing-page/Stats";
import HowItWorks from "@/components/landing-page/HowItWorks";
import WhyChoose from "@/components/landing-page/WhyChoose";
import Simplicity from "@/components/landing-page/Simplicity";
import UseCases from "@/components/landing-page/UseCases";
import Pricing from "@/components/landing-page/Pricing";
import Testimonials from "@/components/landing-page/Testimonials";
import PerformancePromise from "@/components/landing-page/PerformancePromise";
import FAQ from "@/components/landing-page/FAQ";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/Footer";
import MouseTracker from "@/components/landing-page/MouseTracker";
import SEO from "@/components/SEO";

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO title="Home" />
      <Navbar />
      <Hero />
      <TrustStatement />
      <Stats />
      <HowItWorks />
      <WhyChoose />
      <Simplicity />
      <UseCases />
      {/* <Pricing /> */}
      <Testimonials />
      <PerformancePromise />
      <FAQ />
      <CTA />
      <Footer />
      <MouseTracker />
    </div>
  );
};

export default Landing;

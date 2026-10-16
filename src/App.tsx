import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ThesisCallout from '@/components/ThesisCallout';
import PremortemSimulator from '@/components/PremortemSimulator';
import ThreeHatsDiagnostic from '@/components/ThreeHatsDiagnostic';
import CodeAudit from '@/components/CodeAudit';
import CTASection from '@/components/CTASection';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-white antialiased">
      <Navbar />
      <Hero />
      <ThesisCallout />
      <PremortemSimulator />
      <ThreeHatsDiagnostic />
      <CodeAudit />
      <CTASection />
      <TestimonialCarousel />
      <Footer />
    </div>
  );
}

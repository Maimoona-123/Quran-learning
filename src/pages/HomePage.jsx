import Hero from '../components/home/Hero';
import FeatureGrid from '../components/home/FeatureGrid';
import AiHighlight from '../components/home/AiHighlight';
import Testimonials from '../components/home/Testimonials';
import CtaBanner from '../components/home/CtaBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <AiHighlight />
      <Testimonials />
      <CtaBanner />
    </>
  );
}

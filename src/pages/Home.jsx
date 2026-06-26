import Hero from "../components/Hero";
import MarqueeStrip from "../components/MarqueeStrip";
import WhyUs from "../components/WhyUs";
import StatsBand from "../components/StatsBand";
import FeaturedProducts from "../components/FeaturedProducts";
import Industries from "../components/Industries";
import Clients from "../components/Clients";
import CTABand from "../components/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <WhyUs />
      <StatsBand />
      <FeaturedProducts />
      <Clients />
      <Industries />
      <CTABand />
    </>
  );
}

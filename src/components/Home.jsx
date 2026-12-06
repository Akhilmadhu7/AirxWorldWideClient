import FindUsSection from "./FindUsSection";
import HeroSection from "./HeroSection";
import Services from "./Services";
import StatsSection from "./StatSection";
import PartnerSection from "./ui/PartnerSection";
import TrackingCard from "./TrackingCard";
import Associates from "./Associates";
import VolumetricCalculator from "./VolumetricCalculator";
import CustomerQuote from "./CustomerQuote";
import Seo from "./Seo";

const Home = () => {
  return (
    <div className="bg-gray-50">
      <Seo
        title="Rayon Worldwide | International Courier & Logistics"
        description="Fast, reliable international courier services from India to worldwide destinations."
      />
      <HeroSection />
      <TrackingCard />
      <Services />
      <StatsSection />
      <Associates />
      <PartnerSection />
      <FindUsSection />
      <VolumetricCalculator />
      <div id="get-a-quote">
        <CustomerQuote />
      </div>
    </div>
  );
};


export default Home;

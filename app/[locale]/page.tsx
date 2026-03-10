import HeroSection from "./components/hero/hero-section";
import ServiceTimesBar from "./components/hero/service-times-bar";
import QuickActionTiles from "./components/hero/quick-action-tiles";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceTimesBar />
      <QuickActionTiles />
    </>
  );
}

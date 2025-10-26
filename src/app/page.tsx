import HomeContent from "@/components/pages/home/HomeContent";
import HomeHerosection from "@/components/pages/home/HomeHerosection";
import StatisticsSection from "@/components/pages/home/StatisticsSection";

export default function Home() {
  return (
    <div>
      <HomeHerosection />
      <StatisticsSection />
      <HomeContent />
    </div>
  );
}

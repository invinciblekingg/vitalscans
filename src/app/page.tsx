import Hero from "@/components/Hero";
import HealthAssessment from "@/components/HealthAssessment";
import Dashboard from "@/components/Dashboard";
import Recommendations from "@/components/Recommendations";
import FindCare from "@/components/FindCare";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Recommendations />
      <HealthAssessment />
      <Dashboard />
      <FindCare />
    </main>
  );
}

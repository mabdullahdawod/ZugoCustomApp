import LandingPage from "./Website/LandingPage/LandingPage";
import OurServices from "./Website/LandingPage/OurServices";
import ProcessSection from "./Website/LandingPage/ProcessSection";
import OurSkills from "./Website/LandingPage/OurSkills";
import SuccessStories from "./Website/LandingPage/SuccessStories";
import TargetIndustries from "./Website/LandingPage/TargetIndustries";
import CircularStats from "./Website/LandingPage/CircularStats";

export default function Home() {
  return (
    <>
      <LandingPage />
      <OurServices />
      <ProcessSection />
      <OurSkills />
      <CircularStats />
      <SuccessStories />
      <TargetIndustries />
    </>
  );
}

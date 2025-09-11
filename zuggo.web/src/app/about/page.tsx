import AboutLandingPage from "./AboutLandingPage";
import MissionValuePage from "./MissionValuePage";
import InspirationPage from "./InspirationPage";

export default function AboutPage() {
  return (
    <>
      <div data-aos="fade-up">
        <AboutLandingPage />
      </div>
      <div data-aos="fade-up">
        <MissionValuePage />
      </div>
      <div data-aos="fade-up">
        <InspirationPage />
      </div>
    </>
  );
}

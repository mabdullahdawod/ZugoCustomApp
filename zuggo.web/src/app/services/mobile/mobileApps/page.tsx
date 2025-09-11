import AndroidFaq from "./AndroidFaq";
import AppDevJourneySection from "./AppDevJourneySection";
import ChooseZuggo from "./ChooseZuggo";
import MobileHero from "./MobileHero";
import MobileJourney from "./MobileJourney";
import AiApps from "./MobileService";

export default function MobileServicePage() {
  return (
    <>
      <div data-aos="fade-up">
        <MobileHero />
      </div>
      <div data-aos="fade-up">
        <AppDevJourneySection />
      </div>
      <div data-aos="fade-up">
        <AiApps/>

        <MobileJourney />
      </div>
      <div data-aos="fade-up">
        <ChooseZuggo />
      </div>
      <AndroidFaq/>
    </>
  );
}

import AndroidFaq from "./AndroidFaq";
import AppDevJourneySection from "./AppDevJourneySection";
import ChooseZuggo from "./ChooseZuggo";
import MobileHero from "./MobileHero";
import MobileJourney from "./MobileJourney";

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
        <MobileJourney />
      </div>
      <div data-aos="fade-up">
        <ChooseZuggo />
      </div>
      <AndroidFaq/>
    </>
  );
}

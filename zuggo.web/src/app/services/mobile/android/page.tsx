import AndroidFaq from "./AndroidFaq";
import AndroidHero from "./AndroidHero";
import AndroidJourney from "./AndroidJourney";
import BuildAndroid from "./BuildAndroid";

export default function AndroidServicePage() {
  return (
    <>
      <div data-aos="fade-up">
        <AndroidHero />
      </div>
      <div data-aos="fade-up">
        <BuildAndroid />
      </div>
      <div data-aos="fade-up">
        <AndroidJourney />
      </div>
      <div data-aos="fade-up">
        <AndroidFaq />
      </div>
    </>

  );
}


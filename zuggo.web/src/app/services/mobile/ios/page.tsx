import BuildIos from "./BuildIos";
import IosFaq from "./IosFaq";
import IosHero from "./IosHero";
import IosJourney from "./IosJourney";

export default function IOSServicePage() {
  return (
    <>
      <div data-aos="fade-up">
        <IosHero />
      </div>
      <div data-aos="fade-up">
        <BuildIos />
      </div>
      <div data-aos="fade-up">
        <IosJourney />
      </div>
      <div data-aos="fade-up">
        <IosFaq />
      </div>
    </>

  );
}


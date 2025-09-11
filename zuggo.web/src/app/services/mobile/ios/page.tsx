import BuildIos from "./BuildIos";
import IosFaq from "./IosFaq";
import IOSFeatures from "./IOSFeatures";
import IosHero from "./IosHero";
import IosJourney from "./IosJourney";
import AppServices from "./MobileJourney";
import AiApps from "./MobileService";

export default function IOSServicePage() {
  return (
<>

      <IosHero/>
      <BuildIos/>
            <AiApps/>
      <AppServices/>
      <IosFaq/>

</>
 
  );
}


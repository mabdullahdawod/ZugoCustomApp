import ChooseZuggo from "../mobileApps/ChooseZuggo";
import MobileServicePage from "../mobileApps/page";
import AndroidFaq from "./AndroidFaq";
import AndroidFeatures from "./AndroidFeatures";
import AndroidHero from "./AndroidHero";
import BuildAndroid from "./BuildAndroid";
import AppServices from "./MobileJourney";
import AiApps from "./MobileService";

export default function AndroidServicePage() {
  return (
   <>
   <AndroidHero/>
      <BuildAndroid/>
       <AiApps/>
      <AppServices/>
      <AndroidFaq/>
   </>

  );
}


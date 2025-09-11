import MobileServicePage from "../mobile/mobileApps/page";
import ChooseZuggo from "./ChooseZuggo";
import ExpertDev from "./ExpertDev";
import LandingPageCustom from "./LandingPageCustom";
import AppServices from "./MobileJourney";
import AiApps from "./MobileService";
import RightSoftware from "./RightSoftware";

export default function WebServicePage() {
  return (
 <>
 <LandingPageCustom/>
 <RightSoftware/>
 <AiApps/>
 <AppServices/>
 <ChooseZuggo/>
 <ExpertDev/>
 </>
  );
}

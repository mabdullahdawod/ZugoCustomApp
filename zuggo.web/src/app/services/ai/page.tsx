import AiApps from "./AiApps";
import AiLandingPage from "./AiLandingPage";
import AiTestimonials from "./AiTestimonials";
import EngageDev from "./EngageDev";
import RightSoftware from "./RightSoftware";
import WhyAiServices from "./WhyAiServices";

export default function AIServicePage() {
  return (
    <>
    <AiLandingPage/>
      {/* <div data-aos="fade-up">
        <RightSoftware />
      </div> */}
      <div data-aos="fade-up">
        <WhyAiServices />
      </div>
      <div data-aos="fade-up">
        <AiApps />
      </div>
      {/* <div data-aos="fade-up">
        <AiTestimonials />
      </div> */}
      <div data-aos="fade-up">
        {/* <EngageDev /> */}
      </div>
      |<AiTestimonials/>
    </>
  );
}

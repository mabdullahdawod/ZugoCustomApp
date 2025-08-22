import AiApps from "./AiApps";
import AiTestimonials from "./AiTestimonials";
import EngageDev from "./EngageDev";
import ExpertDev from "./ExpertDev";
import RightSoftware from "./RightSoftware";
import WhyAiServices from "./WhyAiServices";

export default function AIServicePage() {
  return (
    <>
      <div data-aos="fade-up">
        <RightSoftware />
      </div>
      <div data-aos="fade-up">
        <WhyAiServices />
      </div>
      <div data-aos="fade-up">
        <AiApps />
      </div>
      <div data-aos="fade-up">
        <AiTestimonials />
      </div>
      <div data-aos="fade-up">
        <ExpertDev />
      </div>
      <div data-aos="fade-up">
        <EngageDev />
      </div>
    </>
  );
}

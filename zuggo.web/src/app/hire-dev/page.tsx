import AiTestimonials from "./AiTestimonials";
import EngageDev from "./EngageDev";
import ExpertDev from "./ExpertDev";
import HireDevBenefits from "./HireDevBenefits";
import HireDevHero from "./HireDevHero";
import HiringProcess from "./HiringProcess";
import MobileFaq from "./MobileFaq";
import Showcase from "./Showcase";


export default function HireDevPage() {
  return (
    <>
      <div data-aos="fade-up">
        <HireDevHero />
      </div>
      <div data-aos="fade-up">
        <HireDevBenefits />
      </div>
      <div data-aos="fade-up">
        <ExpertDev />
      </div>
      <div data-aos="fade-up">
        <EngageDev />
      </div>
      <div data-aos="fade-up">
        <AiTestimonials />
      </div>
      <div data-aos="fade-up">
        <MobileFaq />
      </div>
      <div data-aos="fade-up">
        <HiringProcess />
      </div>
      <Showcase/>
    </>

  );
}

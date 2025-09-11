import BenefitsUIUx from "./BenefitsUIUx";
import DesignServices from "./DesignServices";
import FAQSection from "./FAQSection";
import HireUIUx from "./HireUIUx";
import TimelineUiux from "./TimelineUiux";
import UILandingPage from "./UILandingPage";
import UiUxToolsTech from "./UiUxTech";

export default function UIUXServicePage() {
  return (
    <>
      <div data-aos="fade-up">
        <UILandingPage />
      </div>
      <div data-aos="fade-up">
        <DesignServices />
      </div>
      <div data-aos="fade-up">
        <HireUIUx />
      </div>
      <div data-aos="fade-up">
        <BenefitsUIUx />
      </div>
      <div data-aos="fade-up">
        <TimelineUiux />
      </div>
      <div data-aos="fade-up">
        <UiUxToolsTech />
      </div>
      <div data-aos="fade-up">
        <FAQSection />
      </div>
    </>
  );
}

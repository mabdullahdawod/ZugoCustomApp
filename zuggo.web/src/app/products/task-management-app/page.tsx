import TaskManagementLandingPage from "./TaskManagementLandingPage";
import AboutTask from "./AboutTask";
import HowApp from "./HowApp";
import ExpertDev from "./ExpertDev";
import TaskTypes from "./TaskTypes";

export default function TaskManagementAppPage() {
  return (
    <>
      <TaskManagementLandingPage />
      <TaskTypes/>

      <AboutTask/>
      <ExpertDev/>
      <HowApp/>

    </>
  );
}

import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { CVUpload } from "./pages/CVUpload";
import { Questionnaire } from "./pages/Questionnaire";
import { Dashboard } from "./pages/Dashboard";
import { Recommendations } from "./pages/Recommendations";
import { JobDetail } from "./pages/JobDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/upload",
    Component: CVUpload,
  },
  {
    path: "/questionnaire",
    Component: Questionnaire,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/recommendations",
    Component: Recommendations,
  },
  {
    path: "/recommendations/:jobId",
    Component: JobDetail,
  },
]);

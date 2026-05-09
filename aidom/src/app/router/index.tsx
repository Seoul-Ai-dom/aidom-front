import { createBrowserRouter } from "react-router-dom";

import SocialLoginPage from "../../features/auth/pages/SocialLoginPage";
import SignupPage from "../../features/auth/pages/SignupPage";
import OnboardingPage from "../../features/auth/pages/OnboardingPage";

import HomePage from "../../features/home/pages/HomePage";
import RecommendPage from "../../features/home/pages/RecommendPage";

import MapPage from "../../features/facility/pages/MapPage";
import FacilityDetailPage from "../../features/facility/pages/FacilityDetailPage";

import MyPage from "../../features/mypage/pages/MyPage";

import SchedulePage from "../../features/schedule/pages/SchedulePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },

  {
    path: "/recommend",
    element: <RecommendPage />,
  },

  {
    path: "/login",
    element: <SocialLoginPage />,
  },

  {
    path: "/signup",
    element: <SignupPage />,
  },

  {
    path: "/onboarding",
    element: <OnboardingPage />,
  },

  {
    path: "/map",
    element: <MapPage />,
  },

  {
    path: "/facility/:id",
    element: <FacilityDetailPage />,
  },

  {
    path: "/mypage",
    element: <MyPage />,
  },

  {
    path: "/schedule",
    element: <SchedulePage />,
  },
]);

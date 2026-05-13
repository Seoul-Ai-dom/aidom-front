import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../../features/auth/pages/LoginPage";
import SignupPage from "../../features/auth/pages/SignupPage";
import KakaoCallbackPage from "../../features/auth/pages/KakaoCallbackPage";

import HomePage from "../../features/home/pages/HomePage";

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
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/signup",
    element: <SignupPage />,
  },

  {
    path: "/auth/callback",
    element: <KakaoCallbackPage />,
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

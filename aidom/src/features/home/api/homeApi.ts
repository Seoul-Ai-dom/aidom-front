import { api } from "../../../api/client";

import type {
  UserProfile,
  RecentVisit,
  RecommendFacility,
} from "../types/home";

export const getMyProfile = async () => {
  const response = await api.get<UserProfile>("/api/v1/users/me");

  return response.data;
};

export const getRecentVisits = async () => {
  const response = await api.get<RecentVisit[]>(
    "/api/v1/users/me/visits/recent?limit=1",
  );

  return response.data;
};

export const getRecommendations = async (childId: number) => {
  const response = await api.get<RecommendFacility[]>(
    `/api/v1/facilities/recommend?childId=${childId}`,
  );

  return response.data;
};

import type { UserProfile, RecentVisit } from "../features/home/types/home";

export const mockUserProfile: UserProfile = {
  userId: 1,

  parentInfo: {
    name: "김서울",
  },

  children: [
    {
      id: 1,
      name: "김서울",
      gender: "FEMALE",
      birthDate: "2018-03-15",
    },
  ],
};

export const mockRecentVisit: RecentVisit = {
  visitId: 1,
  facilityId: "FAC001",
  facilityName: "노원 아이 돌봄센터",
  serviceType: "돌봄시설",
  visitDate: "2025-06-01",
  status: "CONFIRMED",
};

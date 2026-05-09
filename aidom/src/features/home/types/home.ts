export interface UserProfile {
  userId: number;

  parentInfo: {
    name: string;
  };

  children: {
    id?: number;
    name: string;
    gender: string;
    birthDate: string;
  }[];
}

export interface RecentVisit {
  visitId: number;
  facilityId: string;
  facilityName: string;
  serviceType: string;
  visitDate: string;
  status: string;
}

export interface RecommendFacility {
  id: string;
  facilityName: string;
  serviceType: string;
  districtName: string;
  distance: string;
  operatingHours: string;
  ageTag: string;
  featureTag: string;
  thumbnailUrl: string;
  recommendReason: string;
}

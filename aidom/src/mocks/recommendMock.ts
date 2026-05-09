import type { RecommendFacility } from "../features/home/types/home";

export const mockRecommendations: RecommendFacility[] = [
  {
    id: "FAC001",

    facilityName: "노원아이돌봄센터",

    serviceType: "우리동네키움센터",

    districtName: "노원구",

    distance: "0.8km",

    operatingHours: "08:00~20:00",

    ageTag: "6~12세",

    featureTag: "방과후 돌봄",

    thumbnailUrl: "https://picsum.photos/100",

    recommendReason:
      "노원구 거주지 반경 1km 이내의 가까운 거리에서 6~12세 초등생을 위한 안전한 방과 후 돌봄을 제공합니다. 지자체가 관리하는 검증된 시설로, 보호자가 안심하고 아이를 맡길 수 있는 최적의 장소입니다.",
  },

  {
    id: "FAC002",

    facilityName: "하계극동아이휴센터",

    serviceType: "방과후돌봄",

    districtName: "노원구",

    distance: "0.4km",

    operatingHours: "08:00~20:00",

    ageTag: "6~12세",

    featureTag: "놀이 중심",

    thumbnailUrl: "https://picsum.photos/101",

    recommendReason:
      "현재 위치 반경 1km 내 초등생(6~12세)을 위한 맞춤형 방과 후 돌봄 시설로, 아이의 창의성을 높여줄 다양한 놀이 중심 프로그램이 준비되어 있습니다.",
  },
];

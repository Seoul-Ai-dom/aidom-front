import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BottomNav from "../../../components/layout/BottomNav";

import type { RecommendFacility } from "../types/home";

import { mockRecommendations } from "../../../mocks/recommendMock";

// 실제 API 연결 시 사용
// import {
//   getRecommendations,
// } from "../api/homeApi";

export default function RecommendPage() {
  const navigate = useNavigate();

  //    실제 API 붙일 때 아래처럼 교체
  //    const data =
  //      await getRecommendations(childId);

  const [facilities] = useState<RecommendFacility[]>(mockRecommendations);

  return (
    <div className="min-h-screen bg-brand-page pb-32">
      {/* 헤더 */}
      <header className="bg-brand-bg px-safe pt-8 pb-6 relative">
        <button
          onClick={() => navigate(-1)}
          className="
            absolute
            left-6
            top-8
            text-3xl
          "
        >
          ←
        </button>

        <h1
          className="
            text-title
            text-center
            text-brand-secondary
          "
        >
          AI 맞춤 시설 추천
        </h1>
      </header>

      <main className="px-safe pt-4">
        {/* 로딩 */}
        <section
          className="
            rounded-input
            bg-brand-bg
            px-4
            py-4
            mb-6
          "
        >
          <p
            className="
              text-body
              text-brand-secondary
            "
          >
            우리 아이의 성향 기반으로 분석 중..
          </p>
        </section>

        {/* 현재 위치 */}
        <p
          className="
            mb-4
            text-caption
            text-brand-secondary
          "
        >
          현재 위치 기준 · 노원구 상계동
        </p>

        {/* 카드 */}
        <section className="space-y-6">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              onClick={() => navigate(`/facility/${facility.id}`)}
              className="
                  cursor-pointer
                  rounded-card
                  border
                  border-brand-border
                  bg-brand-bg
                  p-5
                "
            >
              {/* 상단 */}
              <div className="flex gap-4">
                <img
                  src={facility.thumbnailUrl}
                  alt="facility"
                  className="
                      w-14
                      h-14
                      rounded-xl
                      object-cover
                      shrink-0
                    "
                />

                <div>
                  <h2
                    className="
                        text-title
                        text-brand-secondary
                      "
                  >
                    {facility.facilityName}
                  </h2>

                  <p
                    className="
                        mt-1
                        text-body
                        text-brand-secondary
                      "
                  >
                    {facility.distance} {facility.operatingHours}
                  </p>
                </div>
              </div>

              {/* 태그 */}
              <div
                className="
                    flex
                    flex-wrap
                    gap-2
                    mt-5
                  "
              >
                {[
                  facility.ageTag,
                  facility.districtName,
                  "거주지 반경 1km",
                  facility.featureTag,
                ].map((tag) => (
                  <div
                    key={tag}
                    className="
                          px-3
                          py-2
                          rounded-xl
                          bg-brand-primary
                          text-caption
                        "
                  >
                    {tag}
                  </div>
                ))}
              </div>

              {/* AI 추천 */}
              <div className="mt-6">
                <h3
                  className="
                      text-title
                      text-brand-secondary
                      mb-3
                    "
                >
                  AI 추천
                </h3>

                <div
                  className="
                      bg-white
                      border
                      rounded-input
                      p-4
                    "
                >
                  <p
                    className="
                        text-body
                        leading-loose
                      "
                  >
                    "{facility.recommendReason}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BottomNav from "../../../components/layout/BottomNav";

import type { UserProfile, RecentVisit } from "../types/home";

import { mockUserProfile, mockRecentVisit } from "../../../mocks/homeMock";

// 실제 API 연결 시 사용
// import {
//   getMyProfile,
//   getRecentVisits,
// } from "../api/homeApi";

export default function HomePage() {
  const navigate = useNavigate();

  //    실제 API 붙일 때 아래처럼 교체 예정
  //    const profileData = await getMyProfile();
  //    const visitData = await getRecentVisits();

  const [profile] = useState<UserProfile>(mockUserProfile);

  const [visit] = useState<RecentVisit>(mockRecentVisit);

  const child = profile.children[0];

  const handleCall = () => {
    window.location.href = "tel:02-1234-5678";
  };

  return (
    <div className="min-h-screen bg-brand-page pb-32">
      {/* Header */}
      <header className="bg-brand-bg px-safe pt-8 pb-6">
        <h1 className="text-title text-brand-primary font-bold">AI-DAM</h1>
      </header>

      {/* Main */}
      <main className="px-safe pt-10">
        {/* Greeting */}
        <section className="mb-10">
          <h2
            className="
              text-hero
              text-brand-secondary
            "
          >
            안녕하세요, {profile.parentInfo.name} 어머님!
          </h2>

          <p
            className="
              mt-6
              text-body
              text-brand-secondary
              leading-loose
            "
          >
            오늘 {child.name} 어린이와 함께할
            <br />
            최고의 장소를 찾아보세요 :)
          </p>
        </section>

        {/* Child Card */}
        <section
          className="
            mb-10
            rounded-card
            border
            border-brand-border
            bg-brand-bg
            p-5
          "
        >
          {/* Child Profile */}
          <div
            className="
              flex
              items-center
              gap-4
              pb-5
              border-b
              border-brand-border
            "
          >
            {/* Avatar */}
            <div
              className="
                w-14
                h-14
                rounded-full
                bg-yellow-200
                shrink-0
              "
            />

            <p
              className="
                text-title
                text-brand-secondary
              "
            >
              {child.name} (7세 여자)
            </p>
          </div>

          {/* Visit */}
          <div className="pt-5">
            <p
              className="
                mb-4
                text-body
                text-brand-secondary
              "
            >
              최근 방문한 장소
            </p>

            {/* Center Card */}
            <div
              onClick={() => navigate(`/facility/${visit.facilityId}`)}
              className="
                cursor-pointer
                rounded-input
                bg-white
                border
                p-4
              "
            >
              <h3
                className="
                  text-title
                  text-brand-secondary
                "
              >
                {visit.facilityName}
              </h3>

              <p
                className="
                  mt-2
                  text-caption
                  text-brand-secondary
                "
              >
                {visit.serviceType}
              </p>

              {/* Call */}
              <button
                onClick={(e) => {
                  e.stopPropagation();

                  handleCall();
                }}
                className="
                  mt-5
                  w-full
                  h-12
                  rounded-input
                  bg-brand-secondary
                  text-white
                  text-button
                "
              >
                문의하기
              </button>
            </div>
          </div>
        </section>

        {/* AI CTA */}
        <button
          onClick={() => navigate("/recommend")}
          className="
            w-full
            h-16
            rounded-button
            bg-brand-primary
            text-button
            text-brand-secondary
          "
        >
          원클릭 AI 시설 추천 바로가기
        </button>
      </main>

      <BottomNav />
    </div>
  );
}

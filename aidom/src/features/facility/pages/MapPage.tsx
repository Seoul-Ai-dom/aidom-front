import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BottomNav from "../../../components/layout/BottomNav";

import type { Facility } from "../types/facility";

import { mockFacilities } from "../../../mocks/facilityMock";

const districtMap = {
  강남구: ["삼성동", "역삼동", "개포동"],

  종로구: ["혜화동", "평창동", "사직동"],

  노원구: ["상계동", "중계동", "하계동"],
};

const serviceOptions = ["우리동네키움센터", "육아종합지원센터", "아이휴센터"];

const careOptions = ["시간 돌봄", "상시 돌봄", "놀이 프로그램"];

export default function MapPage() {
  const navigate = useNavigate();

  const [facilities] = useState<Facility[]>(mockFacilities);

  const [showFilter, setShowFilter] = useState(false);

  const [selectedDistrict, setSelectedDistrict] = useState("강남구");

  const [selectedDong, setSelectedDong] = useState("");

  const [selectedService, setSelectedService] = useState("");

  const [selectedCare, setSelectedCare] = useState("");

  const currentDongs =
    districtMap[selectedDistrict as keyof typeof districtMap];

  return (
    <div className="min-h-screen bg-brand-page pb-28">
      {/* Header */}
      <header className="bg-brand-bg px-safe pt-8 pb-5">
        <h1 className="text-title text-brand-primary">AI-DAM</h1>
      </header>

      {/* Map */}
      <section className="relative">
        <div
          id="map"
          className="
            relative
            w-full
            h-[300px]
            bg-[#F7F4E8]
          "
        >
          <img
            src="/icons/marker.svg"
            alt="marker"
            className="
              absolute
              left-[35%]
              top-[40%]
              w-9
            "
          />

          <img
            src="/icons/marker.svg"
            alt="marker"
            className="
              absolute
              right-[12%]
              bottom-[18%]
              w-9
            "
          />
        </div>

        {/* Search Bar */}
        <div
          className="
            absolute
            top-4
            left-4
            right-4
            h-11
            bg-white
            rounded-xl
            shadow
            px-3
            flex
            items-center
            justify-between
          "
        >
          <button onClick={() => setShowFilter(true)}>
            <img src="/icons/filter.svg" alt="filter" className="w-5 h-5" />
          </button>

          <button>
            <img src="/icons/search.svg" alt="search" className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Facility Cards */}
      <section className="px-safe py-5 space-y-4">
        {facilities.map((facility) => (
          <button
            key={facility.id}
            onClick={() => navigate(`/facility/${facility.id}`)}
            className="
                w-full
                bg-white
                border
                rounded-2xl
                p-3
                flex
                gap-3
              "
          >
            <img
              src={facility.thumbnailUrl}
              alt="facility"
              className="
                  w-24
                  h-24
                  rounded-xl
                  object-cover
                "
            />

            <div className="text-left">
              <h3 className="text-[18px] font-bold">{facility.facilityName}</h3>

              <p className="text-[13px] mt-2">
                {facility.distance}

                {" | "}

                {facility.serviceType}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* Filter */}
      {showFilter && (
        <div
          className="
            fixed
            inset-0
            bg-black/30
            z-50
          "
        >
          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              bg-white
              rounded-t-[32px]
              p-5
            "
          >
            <h2 className="text-title mb-5">필터</h2>

            {/* Region Picker */}
            <p className="mb-3">지역</p>

            <div className="flex gap-3 mb-6">
              {/* Left */}
              <div className="flex-1 border rounded-xl overflow-hidden">
                {Object.keys(districtMap).map((district) => (
                  <button
                    key={district}
                    onClick={() => setSelectedDistrict(district)}
                    className={`
                        w-full
                        p-3
                        text-left
                        ${
                          selectedDistrict === district
                            ? "bg-brand-primary"
                            : "bg-white"
                        }
                      `}
                  >
                    {district}
                  </button>
                ))}
              </div>

              {/* Right */}
              <div className="flex-1 border rounded-xl overflow-hidden">
                {currentDongs.map((dong) => (
                  <button
                    key={dong}
                    onClick={() => setSelectedDong(dong)}
                    className={`
                        w-full
                        p-3
                        text-left
                        ${
                          selectedDong === dong
                            ? "bg-brand-primary"
                            : "bg-white"
                        }
                      `}
                  >
                    {dong}
                  </button>
                ))}
              </div>
            </div>

            {/* Service */}
            <p className="mb-3">시설유형</p>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {serviceOptions.map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedService(item)}
                  className={`
                      p-3
                      rounded-xl
                      border
                      ${
                        selectedService === item
                          ? "bg-brand-primary"
                          : "bg-white"
                      }
                    `}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Care */}
            <p className="mb-3">돌봄유형</p>

            <div className="grid grid-cols-2 gap-2 mb-6">
              {careOptions.map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedCare(item)}
                  className={`
                      p-3
                      rounded-xl
                      border
                      ${selectedCare === item ? "bg-brand-primary" : "bg-white"}
                    `}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFilter(false)}
              className="
                w-full
                h-14
                bg-brand-primary
                rounded-2xl
              "
            >
              완료
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}

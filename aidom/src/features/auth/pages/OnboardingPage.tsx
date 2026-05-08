import { useNavigate } from "react-router-dom";

import { completeOnboarding } from "../api/onboardingApi";
import { useOnboardingStore } from "../store/onboardingStore";

import { SEOUL_DISTRICTS } from "../../../constants/location";

import { formatBirthDate, formatPhoneNumber } from "../../../utils/formatter";

export default function OnboardingPage() {
  const navigate = useNavigate();

  const {
    parentName,
    parentBirth,
    relation,
    district,
    phone,

    childName,
    childBirth,
    gender,
    specialNote,

    setField,
  } = useOnboardingStore();

  const handleSubmit = async () => {
    if (!parentName || !childName || !phone) {
      alert("필수 정보를 입력해주세요.");

      return;
    }

    if (parentBirth.length !== 10 || childBirth.length !== 10) {
      alert("생년월일 형식을 확인해주세요.");

      return;
    }

    try {
      await completeOnboarding({
        parentInfo: {
          name: parentName,
          relation,
          birthDate: parentBirth.replace(/\./g, "-"),
          district,
          phone,
        },

        children: [
          {
            name: childName,
            gender,

            birthDate: childBirth.replace(/\./g, "-"),

            specialNote,
          },
        ],
      });

      navigate("/");
    } catch (error) {
      console.error(error);

      alert("회원가입에 실패했습니다.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-32">
      {/* Header */}
      <div className="bg-brand-bg px-6 py-8">
        <h1 className="text-4xl font-bold text-brand-primary">AI-DAM</h1>
      </div>

      <div className="px-6 py-8 space-y-10">
        {/* 보호자 */}
        <section>
          <h2 className="mb-4 text-2xl font-bold text-brand-secondary">
            보호자 정보 입력
          </h2>

          <div
            className="
              rounded-[24px]
              border
              border-brand-border
              bg-brand-bg
              p-6
              space-y-5
            "
          >
            {/* 성함 */}
            <div>
              <p className="mb-2 font-semibold">성함</p>

              <input
                value={parentName}
                onChange={(e) => setField("parentName", e.target.value)}
                placeholder="성함을 입력해주세요"
                className="
                  w-full
                  h-14
                  px-4
                  rounded-xl
                  bg-brand-input
                "
              />
            </div>

            {/* 생년월일 + 관계 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="mb-2 font-semibold">생년월일</p>

                <input
                  value={parentBirth}
                  onChange={(e) =>
                    setField("parentBirth", formatBirthDate(e.target.value))
                  }
                  placeholder="0000.00.00"
                  className="
                    w-full
                    h-14
                    px-4
                    rounded-xl
                    bg-brand-input
                  "
                />
              </div>

              <div>
                <p className="mb-2 font-semibold">관계</p>

                <select
                  value={relation}
                  onChange={(e) => setField("relation", e.target.value)}
                  className="
                    w-full
                    h-14
                    px-4
                    rounded-xl
                    bg-brand-input
                  "
                >
                  <option value="MOTHER">모</option>

                  <option value="FATHER">부</option>
                </select>
              </div>
            </div>

            {/* 지역 */}
            <div>
              <p className="mb-2 font-semibold">거주지역</p>

              <div className="grid grid-cols-2 gap-3">
                <select
                  disabled
                  className="
                    w-full
                    h-14
                    px-4
                    rounded-xl
                    bg-brand-input
                  "
                >
                  <option>서울특별시</option>
                </select>

                <select
                  value={district}
                  onChange={(e) => setField("district", e.target.value)}
                  className="
                    w-full
                    h-14
                    px-4
                    rounded-xl
                    bg-brand-input
                  "
                >
                  {SEOUL_DISTRICTS.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 연락처 */}
            <div>
              <p className="mb-2 font-semibold">연락처</p>

              <input
                value={phone}
                onChange={(e) =>
                  setField("phone", formatPhoneNumber(e.target.value))
                }
                placeholder="010-0000-0000"
                className="
                  w-full
                  h-14
                  px-4
                  rounded-xl
                  bg-brand-input
                "
              />
            </div>
          </div>
        </section>

        {/* 아이 */}
        <section>
          <h2 className="mb-4 text-2xl font-bold text-brand-secondary">
            아이 정보 입력
          </h2>

          <div
            className="
              rounded-[24px]
              border
              border-brand-border
              bg-brand-bg
              p-6
              space-y-5
            "
          >
            {/* 이름 */}
            <div>
              <p className="mb-2 font-semibold">성함</p>

              <input
                value={childName}
                onChange={(e) => setField("childName", e.target.value)}
                placeholder="성함을 입력해주세요"
                className="
                  w-full
                  h-14
                  px-4
                  rounded-xl
                  bg-brand-input
                "
              />
            </div>

            {/* 생년월일 + 성별 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="mb-2 font-semibold">생년월일</p>

                <input
                  value={childBirth}
                  onChange={(e) =>
                    setField("childBirth", formatBirthDate(e.target.value))
                  }
                  placeholder="0000.00.00"
                  className="
                    w-full
                    h-14
                    px-4
                    rounded-xl
                    bg-brand-input
                  "
                />
              </div>

              <div>
                <p className="mb-2 font-semibold">성별</p>

                <div
                  className="
                    flex
                    h-14
                    overflow-hidden
                    rounded-xl
                  "
                >
                  <button
                    type="button"
                    onClick={() => setField("gender", "MALE")}
                    className={`
                      flex-1
                      ${
                        gender === "MALE"
                          ? "bg-brand-secondary text-white"
                          : "bg-brand-input"
                      }
                    `}
                  >
                    남자
                  </button>

                  <button
                    type="button"
                    onClick={() => setField("gender", "FEMALE")}
                    className={`
                      flex-1
                      ${
                        gender === "FEMALE"
                          ? "bg-brand-secondary text-white"
                          : "bg-brand-input"
                      }
                    `}
                  >
                    여자
                  </button>
                </div>
              </div>
            </div>

            {/* 특이사항 */}
            <div>
              <p className="mb-2 font-semibold">특이사항 (알레르기 여부 등)</p>

              <input
                value={specialNote}
                onChange={(e) => setField("specialNote", e.target.value)}
                placeholder="아이의 특이사항을 입력해주세요"
                className="
                  w-full
                  h-14
                  px-4
                  rounded-xl
                  bg-brand-input
                "
              />
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <div
        className="
          fixed
          bottom-6
          left-4
          right-4
        "
      >
        <button
          onClick={handleSubmit}
          className="
            w-full
            h-16
            rounded-2xl
            bg-brand-primary
            font-bold
            text-lg
          "
        >
          가입 완료하기
        </button>
      </div>
    </div>
  );
}

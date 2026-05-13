import { BASE_URL } from "../../../api/client";

const KAKAO_AUTH_URL = `${BASE_URL}/oauth2/authorization/kakao`;

export default function LoginPage() {
  const handleKakaoLogin = () => {
    window.location.href = KAKAO_AUTH_URL;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm px-6">
        <h1 className="mb-8 text-center text-2xl font-bold text-gray-900">
          로그인
        </h1>
        <button
          onClick={handleKakaoLogin}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FEE500] px-4 py-3 text-base font-semibold text-[#191919] hover:brightness-95 transition"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 2C5.029 2 1 5.129 1 8.998c0 2.467 1.637 4.633 4.104 5.87l-1.04 3.846a.307.307 0 00.463.34l4.457-2.94c.33.03.666.046 1.016.046 4.971 0 9-3.13 9-6.998C19 5.129 14.971 2 10 2"
              fill="#191919"
            />
          </svg>
          카카오 로그인
        </button>
      </div>
    </div>
  );
}

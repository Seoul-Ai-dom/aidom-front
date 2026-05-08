// import { exchangeCode } from "../api/authApi";
// import { useAuthStore } from "../../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function SocialLoginPage() {
  // const { setTokens } = useAuthStore();

  // const handleKakaoLogin = async () => {
  //   const code = "임시인가코드";

  //   const result = await exchangeCode({
  //     code,
  //   });

  //   setTokens(result.accessToken, result.refreshToken);

  //   console.log(result);
  // };

  const navigate = useNavigate();

  const handleKakaoLogin = () => {
    navigate("/signup");
  };

  return (
    <div className="flex flex-col justify-between h-screen px-4 py-12 bg-brand-bg">
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-brand-primary">AI-DAM</h1>

        <p className="mt-4 text-sm text-brand-secondary">
          아이담 : 우리 아이를 믿고 맡길 수 있는 공간
        </p>
      </div>

      <div className="space-y-3">
        <button className="w-full h-14 rounded-mobile bg-white">
          구글 계정으로 시작
        </button>

        <button
          onClick={handleKakaoLogin}
          className="w-full h-14 rounded-mobile bg-brand-primary font-semibold"
        >
          카카오 계정으로 시작
        </button>
      </div>
    </div>
  );
}

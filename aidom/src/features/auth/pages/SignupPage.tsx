import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/onboarding");
  };

  return (
    <div className="flex flex-col justify-between h-screen px-4 py-12 bg-brand-bg">
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-brand-primary">AI-DAM</h1>

        <p className="mt-8 text-sm text-brand-secondary text-center leading-6">
          아이의 정보를 입력해 주시면
          <br />딱 맞는 돌봄 시설을 추천해드릴게요!
        </p>
      </div>

      <button
        onClick={handleNext}
        className="
          w-full 
          h-14 
          rounded-mobile 
          bg-brand-primary 
          font-semibold
          text-black
        "
      >
        정보 입력하기
      </button>
    </div>
  );
}

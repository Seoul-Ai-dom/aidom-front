import { useLocation, useNavigate } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();

  const location = useLocation();

  const isHome = location.pathname === "/";

  const isSearch = location.pathname === "/map";

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        bg-brand-bg
        rounded-t-[32px]
        px-8
        py-6
        flex
        justify-between
      "
    >
      <button onClick={() => navigate("/")}>
        <img
          src={isHome ? "/icons/HomeOn.svg" : "/icons/HomeOff.svg"}
          alt="home"
        />
      </button>

      <button onClick={() => navigate("/map")}>
        <img
          src={isSearch ? "/icons/SearchOn.svg" : "/icons/SearchOff.svg"}
          alt="search"
        />
      </button>

      <button onClick={() => navigate("/mypage")}>
        <img src="/icons/SmileOff.svg" alt="mypage" />
      </button>
    </div>
  );
}

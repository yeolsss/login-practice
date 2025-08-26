import { Link, Outlet } from "react-router";
import { useAuthStore } from "../store/auth.store";
import { useEffect } from "react";
import { issueToken } from "../api/auth";

const Header = () => {
  const { accessToken, setAccessToken } = useAuthStore();

  useEffect(() => {
    const fetchData = async () => {
      const data = await issueToken();
      setAccessToken(data.accessToken);
    };
    fetchData();
  }, [setAccessToken]);

  return (
    <>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Link to="/">Home</Link>
        {accessToken ? (
          <Link to="#">로그아웃</Link>
        ) : (
          <Link to="/login">로그인</Link>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Header;

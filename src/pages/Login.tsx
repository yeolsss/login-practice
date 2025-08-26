// id, pw 입력 후 login 요청

import { useState, type ChangeEvent, type FormEvent } from "react";
import { loginApi } from "../api/auth";
import { useAuthStore } from "../store/auth.store";
import { useNavigate } from "react-router";

const Login = () => {
  const [id, setId] = useState("yeol@gmail.com");
  const [pw, setPw] = useState("qwe123");
  const { setAccessToken } = useAuthStore();
  const navigate = useNavigate();

  const handleIdOnchange = (e: ChangeEvent<HTMLInputElement>) => {
    setId(e.target.value);
  };
  const handlePwOnchange = (e: ChangeEvent<HTMLInputElement>) => {
    setPw(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const result = await loginApi(id, pw);

      /* id : yeol@gmail.com
    password: qwe123 */
      //전역 관리를 해봅시다.
      const accessToken = result.accessToken;
      setAccessToken(accessToken);
      navigate("/");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "로그인 중 오류가 발생했습니다";
      alert(errorMessage);
    }
  };

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        alignItems: "center",
      }}
      onSubmit={handleSubmit}
    >
      <input
        type="id"
        style={{ width: "200px", padding: "5px 2px" }}
        placeholder="id를 입력하세요."
        value={id}
        onChange={handleIdOnchange}
      ></input>
      <input
        type="password"
        style={{ width: "200px", padding: "5px 2px" }}
        placeholder="비밀번호를 입력하세요."
        value={pw}
        onChange={handlePwOnchange}
      ></input>
      <button
        type="submit"
        style={{
          width: "200px",
          backgroundColor: "black",
          color: "white",
          padding: "5px 0",
          cursor: "pointer",
        }}
      >
        로그인
      </button>
    </form>
  );
};

export default Login;

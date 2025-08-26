// 로그인 정보 확인 후
// 조건부 렌더링으로 버튼을 만들자. => 로그인 시 로그아웃 / 비로그인 시 로그인
// body에도 로그인 인지 아닌지 표시 정도만.

import { getTodos } from "../api/todo";
import { useAuthStore } from "../store/auth.store";

const Home = () => {
  const { accessToken } = useAuthStore();
  console.log({ accessToken });
  const getTodo = async () => {
    const res = await getTodos();
    console.log({ res });
  };
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        {accessToken ? "로그인 됨" : "로그인 해"}
        <button onClick={getTodo}>투두</button>
      </div>
    </>
  );
};

export default Home;

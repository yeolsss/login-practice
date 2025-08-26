import { createBasicTokenBase64 } from "./../util/util";
// auth 관련 endpoint

import { clientAxios } from "../util/axios.util";
import axios from "axios";

/* 
 로그인
	 POST http://localhost:3000/auth/login
		 Authorization: Basic id/password base64로 인코딩
 토큰 재발급
	 POST http://localhost:3000/auth/token/issue  
*/

export const loginApi = async (id: string, pw: string) => {
  try {
    const data = await clientAxios.post(
      "/auth/login",
      {}, //바디
      {
        headers: {
          Authorization: `Basic ${createBasicTokenBase64(id, pw)}`,
        },
      }
    );
    return data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "로그인에 실패했습니다";
      throw new Error(errorMessage);
    }
    throw new Error("로그인 중 오류가 발생했습니다");
  }
};
//새로고침시
export const issueToken = async () => {
  try {
    const result = await clientAxios.post("/auth/token/issue");
    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "토큰 재발급에 실패했습니다.";
      throw new Error(errorMessage);
    }
    throw new Error("토큰 재발급에 실패했습니다.");
  }
};

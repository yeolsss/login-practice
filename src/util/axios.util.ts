// axios instant 생성 및

import axios from "axios";

export const clientAxios = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true, // 쿠키 포함
});

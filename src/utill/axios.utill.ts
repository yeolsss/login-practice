// axios instant 생성 및
// interceptor 생성

import axios from "axios";

export const clientAxios = axios.create({
  baseURL: "http://localhost:3000",
});

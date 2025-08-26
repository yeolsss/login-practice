import axios from "axios";
import { todoAxios } from "../util/client.axios.util";

export const getTodos = async () => {
  try {
    const result = await todoAxios.get("/todos");
    console.log({ result });

    return result.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message || "TODO 정보 호출에 실패했습니다.";
      throw new Error(errorMessage);
    }
    throw new Error("TODO 정보 호출에 실패했습니다.");
  }
};

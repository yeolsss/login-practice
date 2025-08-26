import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../store/auth.store";
import { issueToken } from "../api/auth";

export const todoAxios = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
  withCredentials: true, // 쿠키 포함
});

todoAxios.interceptors.request.use(
  (config) => {
    // Zustand 스토어에서 액세스 토큰을 가져옵니다.
    const { accessToken } = useAuthStore.getState();

    // 토큰이 있으면 Authorization 헤더에 추가합니다.
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 응답 인터셉터: 401 에러 발생 시 토큰을 재발급하고 요청을 재시도합니다.
todoAxios.interceptors.response.use(
  // 1. 정상 응답은 그대로 반환합니다.
  (response) => response,

  // 2. 에러가 발생했을 때 처리합니다.
  async (error: AxiosError) => {
    // `error.config`는 원래 요청에 대한 설정과 정보를 담고 있습니다.
    const originalRequest = error.config as InternalAxiosRequestConfig;

    // 401 에러이고, 재시도한 요청이 아닐 경우에만 토큰 재발급을 시도합니다.
    // `_retry`는 무한 루프를 방지하기 위한 커스텀 플래그입니다.
    if (error.response?.status === 401) {
      // 재시도 요청임을 표시합니다.

      try {
        // 토큰 재발급 API를 호출합니다.
        const { accessToken: newAccessToken } = await issueToken();

        // 재발급에 성공하면
        if (newAccessToken) {
          // 1. Zustand 스토어의 상태를 업데이트합니다.
          useAuthStore.getState().setAccessToken(newAccessToken);

          // 2. 원래 요청의 헤더에 새로운 토큰을 설정합니다.
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          // 3. 원래 요청을 새로운 토큰으로 다시 보냅니다.
          return todoAxios(originalRequest);
        }
      } catch (refreshError) {
        // 토큰 재발급 자체가 실패했을 경우 (예: 리프레시 토큰 만료)
        console.error("Token refresh failed:", refreshError);
        // 로그인 페이지로 리디렉션하거나, 스토어를 초기화합니다.
        useAuthStore.getState().reset();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    // 401 에러가 아니거나, 이미 재시도한 요청이라면 에러를 그대로 반환합니다.
    return Promise.reject(error);
  }
);

// let isRefreshing = false;

// let failedQueue: {
//   resolve: (value: unknown) => void;
//   reject: (reason?: any) => void;
//   config: InternalAxiosRequestConfig;
// }[] = [];

// // 대기 중인 요청 처리
// const processQueue = (error: any = null) => {
//   failedQueue.forEach((request) => {
//     if (error) {
//       request.reject(error);
//     } else {
//       request.resolve(request.config);
//     }
//   });

//   failedQueue = [];
// };

// // interceptor 등등등 을 작성해야함.
// todoAxios.interceptors.request.use(
//   (config) => {
//     const { accessToken } = useAuthStore.getState();
//     console.log({ accessToken });
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// todoAxios.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const { setAccessToken } = useAuthStore.getState();

//     const originalRequest = error.config as InternalAxiosRequestConfig;

//     // 401 오류이고 재시도 플래그가 없는 경우
//     if (error.response?.status === 401 && !originalRequest.headers._retry) {
//       if (isRefreshing) {
//         // 토큰 갱신 중이면 요청을 큐에 추가
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject, config: originalRequest });
//         });
//       }
//       originalRequest.headers._retry = true; //기본 탑재기능이 아님. 개발자가 만든 플래그.
//       isRefreshing = true;

//       try {
//         // Zustand의 refreshAccessToken 액션 사용
//         const accessToken = await issueToken();

//         if (accessToken.accessToken) {
//           // 새 토큰으로 요청 헤더 업데이트

//           setAccessToken(accessToken);
//           const newToken = useAuthStore.getState().accessToken;
//           if (newToken) {
//             originalRequest.headers.Authorization = `Bearer ${newToken}`;
//           }

//           // 대기 중인 요청 처리
//           processQueue();
//           isRefreshing = false;

//           return todoAxios(originalRequest);
//         } else {
//           // 토큰 갱신 실패
//           processQueue(new Error("토큰 갱신 실패"));
//           isRefreshing = false;

//           // 로그인 페이지로 리다이렉트
//           window.location.href = "/login";
//           return Promise.reject(error);
//         }
//       } catch (refreshError) {
//         // 토큰 갱신 중 오류 발생
//         processQueue(refreshError);
//         isRefreshing = false;

//         // 로그인 페이지로 리다이렉트
//         window.location.href = "/login";
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// // 만약 리프레시를 했다 => 다시 호출하려던 함수를 또 호출 => 여기서 또 만약 만료되면? 무한루프?
// //리프레시 안된다 => 리프레시 토큰만료 => 넌 못지나간다.

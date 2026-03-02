const BASE_API = "http://localhost:3001";

export const API_CONFIG = {
  BASE_URL: BASE_API,
  AUTH: {
    LOGIN: `${BASE_API}/auth/login`,
    REGISTER: `${BASE_API}/auth/register`,
  },
} as const;
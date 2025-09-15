import axios from "axios";
import type { AxiosResponse } from "axios";

const API_URL = "/api/auth";

interface UserData {
  email: string;
  password: string;
  username?: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    username?: string;
  };
}

export const registerUser = async (
  userData: UserData
): Promise<AuthResponse> => {
  const response: AxiosResponse<AuthResponse> = await axios.post(
    `${API_URL}/register`,
    userData
  );
  return response.data;
};

export const loginUser = async (userData: UserData): Promise<AuthResponse> => {
  const response: AxiosResponse<AuthResponse> = await axios.post(
    `${API_URL}/login`,
    userData
  );
  return response.data;
};

export const logoutUser = async (): Promise<void> => {
  await axios.post(`${API_URL}/logout`);
};

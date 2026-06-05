import { httpClient } from "@/core/api/httpClient";
import type { AuthSession } from "@/core/auth/types";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  username: string;
  birthdate: string;
};

export async function loginUser(payload: LoginPayload): Promise<AuthSession> {
  const response = await httpClient.post<AuthSession>("/auth/login", payload);
  return response.data;
}

export async function registerUser(payload: RegisterPayload): Promise<AuthSession> {
  const response = await httpClient.post<AuthSession>("/auth/register", payload);
  return response.data;
}

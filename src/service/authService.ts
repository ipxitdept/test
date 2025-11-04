// src/services/authService.ts
import api from "./api";


export interface LoginResponse {
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    status: string;
    created_at: string;
    updated_at?: string | null;
    title: string;
    role_id: string;
  };
  token: string;
}

export const loginApi = async (email: string, password: string): Promise<LoginResponse> => {
   try {
    const res = await api.post<LoginResponse>("/auth/login", { email, password });
    return res.data;
  } catch (err: any) {
    if (err.response?.status === 401) {
      throw new Error("Wrong email or password");
    }
    if(err.response?.status === 403){
       throw new Error("Your IP Address not allowed");
    }
    throw new Error(err.response?.data?.message || "Wrong email or password");
  }
};

export async function studentLoginApi(email: string, enrollmentNo: string): Promise<any> {
  const res = await api.post<any>("/auth/slogin", { email, enrollment_no: enrollmentNo  });
  return res.data;
}

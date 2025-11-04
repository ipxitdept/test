import { loginApi, LoginResponse, studentLoginApi } from "@/service/authService";
import { toast } from "react-toastify";
import { create } from "zustand";
import { StateStorage } from "zustand/middleware";
import { createJSONStorage, persist } from "zustand/middleware";

const createNoopStorage = (): StateStorage => {
  return {
    getItem(_key: string) {
      return null;
    },
    setItem(_key: string, _value: string) {
      // no-op
    },
    removeItem(_key: string) {
      // no-op
    },
  };
};

const safeSessionStorage = (): StateStorage => {
  if (typeof window === "undefined") {
    return createNoopStorage();
  }
  return sessionStorage;
};

interface AuthState {
  user: any;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<LoginResponse>;
  studentLogin: (email: string, enrollmentNo: string) => Promise<any>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      loading: false,
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const res: LoginResponse = await loginApi(email, password);

          set({
            user: res.data,
            token: res.token || null,
            loading: false,
          });

          return res;
        } catch (err: any) {
          const msg  = err.message || "Unauthorized: Invalid email or password"
          toast.error(msg);
          set({
            error: msg,
            loading: false,
          });
          throw err;
        }
      },
      studentLogin: async (email, enrollmentNo) => {
        set({ loading: true, error: null });
        try {
          const res = await studentLoginApi(email, enrollmentNo);
          set({ 
            user: res.data, 
            token: res.token || null, 
            loading: false 
          });
          // console.log(res.data)
          return res;
        } catch (err: any) {
          const msg = err.message || "Unauthorized: Invalid email or enrollment number";
          toast.error(msg);
          set({ error: msg, loading: false });
          throw err;
        }
      },

      logout: async () => {
        // set({ user: null, token: null });
        await fetch("/api/session", { method: "DELETE" });
        set({ user: null, token: null });
      },
      
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => safeSessionStorage()),
      onRehydrateStorage: () => (state) => {
        // console.log(" Rehydrated", state);
      },
    }
  )
);

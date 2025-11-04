import api from "@/service/api";
import { toast } from "react-toastify";
import { create } from "zustand";

export interface useStudentStore {
  user: any[];
  fees: any[];
  test: any[];
  testQuestion: any[];
  submit: any[];
  loading: boolean;
  error: string | null;

  fetchUserDetail: () => Promise<void>;
  fetchFeesDetail: () => Promise<void>;
  fetchTestList: () => Promise<void>;
  fetchTestQuestion: (id: any) => Promise<void>;
  fetchResultList: (testId: any) => Promise<void>;
  submitTestQuestion: () => Promise<void>;
}

export const useStudentStore = create<any>((set) => ({
  user: [],
  fees: [],
  test: [],
  testQuestion: [],
  submit: [],
  loading: false,
  error: null,

  fetchUserDetail: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/student/details`);
      set({ user: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
  fetchFeesDetail: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/transaction/list`);
      set({ fees: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
  fetchTestList: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/test/list`);
      set({ test: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
  // fetchTestQuestion: async (id: any) => {
  //   set({ loading: true, error: null });
  //   try {
  //     const res = await api.get(`/student/test/resultlist?test_id=${id}`);
  //     console.log(res.data)
  //     set({ testQuestion: res.data.data, loading: false });
  //     console.log(res.data.data);
  //   } catch (error: any) {
  //     set({
  //       error: error.message || "Failed to fetch Result Info",
  //       loading: false,
  //     });
  //   }
  // },
  fetchResultList: async (testId: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/test/resultlist?test_id=${testId}`);
      // console.log(res)
      set({ resultList: res.data.data, loading: false });
      // console.log(res.data.data)
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch result list', loading: false });
    }
  },
  fetchTestQuestion: async (id: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/question/list?test_id=${id}`);
      set({ testQuestion: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
  
  submitTestQuestion: async (data: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/student/test/result", data, {
        headers: { "Content-Type": "application/json" },
      });
      set({ loading: false });
      toast.success("Test submitted successfully");
      return res.data;
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to submit test",
        loading: false,
      });
      throw error;
    }
  },
  fetchNotesList: async (id: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/notes/list`);
      set({ notesList: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
  fetchNotesDetail: async (id: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/student/notes/details/${id}`);
      set({ notesDetail: res.data.data, loading: false });
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch UserInfo",
        loading: false,
      });
    }
  },
}));

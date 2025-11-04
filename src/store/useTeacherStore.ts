import api from "@/service/api";
import { toast } from "react-toastify";
import { create } from "zustand";

export interface createTest {
  application_id: number;
  lavel: string;
  duration: number;
  assign_batch: number;
}
export interface TestDetail {
  id: number;
  duration: string;
  lavel: string;
  created_at: string;
  status: number;
  application: string;
  batch: string;
  branch_name: string;
}
export interface applicationDetail {
  id: number;
  title: string;
  duration: number;
  status: number;
  created_at: string;
  updated_at: string;
  application_id: number;
  lavel: string;
  assign_batch: number;
}
export interface addNotes {
  application_id: number;
  topic: string;
  batch_id: number;
  content: any;
}

export interface updateTestDetail {
  test_id: number;
  application_id: number;
  lavel: string;
  duration: number;
  assign_batch: number;
  status: number;
}
export interface CreateQuestionPayload {
  test_id: number;
  question: string;
  total_option: number;
  option_1: string;
  option_2: string;
  option_3?: string;
  option_4?: string;
  option_5?: string;
  answer: number;
}
export interface QuestionItem {
  id: number;
  test_id: number;
  question: string;
  total_option: number;
  answer: number;
  options: string[];
}
export interface useTeacherStore {
  applications: any[];
  tests: any[];
  notes: any[];
  questions: any[];
  quiz: any[];
  assigntestList: [];
  loading: boolean;
  error: string | null;

  fetchApplications: () => Promise<void>;
  createTest: (data: any) => Promise<void>;
  fetchTests: () => Promise<void>;
  updateTest: (data: any) => Promise<void>;
  fetchNotes: (data: any) => Promise<void>;
  updateNotes: (data: any) => Promise<void>;
  createQuestion: (data: any) => Promise<void>;
  fetchQuizDetail: (data: any) => Promise<void>;
  fetchTestsList: (data: any) => Promise<void>;
}
export const useTeacherStore = create<any>((set) => ({
  applications: [],
  tests: [],
  notes: [],
  assigntestList: [],
  questions: [],
  quiz: [],
  loading: false,
  error: null,

  fetchApplications: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/general/applicationList");
      // console.log(res.data.data);
      set({ applications: res.data.data, loading: false });
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch applications",
        loading: false,
      });
    }
  },
  createTest: async (data: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/teacher/test/createTest", data);
      set({ loading: false });
      toast.success("Test created successfully");
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to create test",
        loading: false,
      });
      throw error;
    }
  },
  fetchTests: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/teacher/test/testList");
      set({ tests: res.data.data, loading: false });
    } catch (error: any) {
      set({
        errorTests: error.message || "Failed to fetch tests",
        loadingTests: false,
      });
    }
  },
  fetchTestsList: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/teacher/test/assignBatchList");
      set({ assigntestList: res.data.data, loading: false });
    } catch (error: any) {
      set({
        errorTests: error.message || "Failed to fetch tests list",
        loadingTests: false,
      });
    }
  },
  updateTest: async (data: updateTestDetail) => {
    set({ loading: true, error: null });
    try {
      const res = await api.patch("/teacher/test/updateTest", data);
      // console.log(res);
      if (res.data.status === false) {
        throw new Error(res.data.message);
      }
      set({ loading: false });
      toast.success("Test updated successfully");
      //   alert("Test updated successfully");
    } catch (error: any) {
      set({ error: error.message || "Failed to update test", loading: false });
      throw error;
    }
  },
  createNotes: async (data: addNotes) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/teacher/test/createNotes", data);
      set({ loading: false });
      toast.success("Notes created successfully");
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to create notes",
        loading: false,
      });
      throw error;
    }
  },
  fetchNotes: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/teacher/test/notesList?page=${page}&limit=${limit}`
      );
      set({ notes: res.data.data, loading: false,page: res.data.page,
        limit: res.data.limit,
        total: res.data.total, });
    } catch (error: any) {
      set({ error: error.message || "Failed to fetch notes", loading: false });
    }
  },
  updateNotes: async (data: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.patch("/teacher/test/updateNotes", data);
      // console.log(res);
      if (res.data.status === false) {
        throw new Error(res.data.message);
      }
      set({ loading: false });
      toast.success("Notes updated successfully");
      //   alert("Test updated successfully");
    } catch (error: any) {
      set({ error: error.message || "Failed to update test", loading: false });
      throw error;
    }
  },
  fetchNoteDetails: async (notes_id: string) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/teacher/test/notesDetails?notes_id=${notes_id}`
      );
      return res.data.data;
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch note details",
        loading: false,
      });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  createQuestion: async (data: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/teacher/test/createQuestion", data);
      set({ loading: false });
      toast.success(res?.data?.message || "Question created successfully");
    } catch (error: any) {
      let msg = "Failed to create question";

      if (error.response && error.response.data) {
        if (error.response.data.error) {
          msg = error.response.data.error;
        } else if (error.response.data.message) {
          msg = error.response.data.message;
        }
      } else if (error.message) {
        msg = error.message;
      }

      toast.error(msg);
    } finally {
      set({ loading: false });
    }
  },
  fetchQuizDetail: async (test_id: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/teacher/test/questionList?test_id=${test_id}`
      );
      return res.data.data;
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch note details",
        loading: false,
      });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  fetchSyllabusList: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/teacher/test/syllabusList?page=${page}&limit=${limit}`
      );
      set({ syllabusList: res.data.data, loading: false,page: res.data.page,
        limit: res.data.limit,
        total: res.data.total, });
    } catch (error: any) {
      set({
        errorTests: error.message || "Failed to fetch tests list",
        loadingTests: false,
      });
    }
  },

  addSyllabus: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/teacher/test/createSyllabus", data);
      // console.log(data)
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  updateSyllabus: async (data: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.patch("/teacher/test/updateSyllabus", data);
      // console.log(res);
      if (res.data.status === false) {
        throw new Error(res.data.message);
      }
      set({ loading: false });
      toast.success("Notes updated successfully");
      //   alert("Test updated successfully");
    } catch (error: any) {
      set({ error: error.message || "Failed to update test", loading: false });
      throw error;
    }
  },
  fetchTestsAnalytics: async (id: any) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/teacher/test/analytics/${id}`);
      set({ testAnalytics: res.data.data, loading: false });
    } catch (error: any) {
      set({
        errorTests: error.message || "Failed to fetch tests list",
        loadingTests: false,
      });
    }
  },
}));

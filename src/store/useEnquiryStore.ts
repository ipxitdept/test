import api from "@/service/api";
// import { error } from "console";
import { create } from "zustand";

export interface Course {
  id: string;
  title: string;
  course_code: string;
  course_fee: string;
  offer_fee: string;
  duration: string;
  description: string;
}
export interface Source {
  id: string;
  name: string;
}
export interface Branch {
  id: string;
  name: string;
  branch_code: string;
  remarks: string;
}
export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  course: number;
  source: number;
  branch: number;
  followup_date: string;
  remarks: string;
}
export interface EnquiryDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  father_name: string | null;
  mother_name: string | null;
  father_phone: string | null;
  paid_fees: string;
  total_fees: string;
  batch: string | null;
  batch_timing: string | null;
  course: string;
  source: string;
  branch: string;
  remarks: string;
  status: string;
  user_id: string;
  created_at: string;
  updated_at: string | null;
  followup_date: string;
  course_name: string;
  source_name: string;
  branch_name: string;
  staff_name: string;
  followups: Array<{
    id: string;
    student_id: string;
    followup_date: string;
    created_at: string;
  }>;
}

export interface StudentsDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  father_name: string | null;
  mother_name: string | null;
  father_phone: string | null;
  paid_fees: string;
  total_fees: string;
  course: string;
  source: string;
  branch: string;
  batch: string | null;
  remarks: string;
  photo: string;
  cancel_reason: string;
  status: string;
  user_id: string;
  created_at: string;
  updated_at: string | null;
  followup_date: string;
  installment_date: string;
  course_name: string;
  batch_name: string;
  branch_name: string;
  staff_name: string;
  transactions: Array<{
    id: string;
    student_id: string;
    amount: string;
    type: string;
    status: string;
    created_at: string;
  }>;
}
interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  branch: string;
  followup_date: string;
  status: string;
}

interface EnquiryState {
  courses: Course[];
  sources: Source[];
  branches: Branch[];
  batch: any[];
  analytics: any | null;
  enquiries: any[];
  enquiriesDetail: EnquiryDetails[];
  studentDetail: any[];
  feeList: any[];
  syllabusList: any[];
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
  total: number;

  fetchCourses: () => Promise<void>;
  fetchSources: () => Promise<void>;
  fetchBranches: () => Promise<void>;
  fetchBatch: () => Promise<void>;

  addEnquiry: (data: any) => Promise<void>;
  updateEnquiry: (id: string, data: FormData) => Promise<void>;
  fetchEnquiries: (
    status: number,
    page?: number,
    limit?: number
  ) => Promise<Enquiry[]>;
  fetchStudentsDetails: (
    status: number,
    page?: number,
    limit?: number,
    search?: string | null
  ) => Promise<StudentsDetails[]>;
  //   fetchEnquiryDetail:()=>Promise<EnquiryDetails[]>
  updateFollowUp: (student_id: string, followup_date: string) => Promise<any>;
  cancelEnquiry: (student_id: string, reason: string) => Promise<any>;
  fetchStaffDashboard: () => Promise<any>;
  // updateFollowUps: (data: any) => Promise<any>;
  updateInstallment: (data: any) => Promise<any>;
  fetchFeeList: (page: number, limit: number) => Promise<any>;
  fetchSyllabusList: (page?: number, limit?: number) => Promise<any>;
  onHold: (data: any) => Promise<any>;
}
export const useEnquiryStore = create<EnquiryState>((set,get) => ({
  courses: [],
  sources: [],
  branches: [],
  batch: [],
  enquiries: [],
  enquiriesDetail: [],
  studentDetail: [],
  feeList: [],
  syllabusList: [],
  analytics: null,
  loading: false,
  error: null,
  page: 1,
  limit: 10,
  total: 0,
  fetchCourses: async () => {
    const state = get();
  if (state.courses && state.courses.length > 0) return;
    set({ loading: true });
    try {
      const res = await api.get("/general/courseList");
      set({ courses: res.data.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchSources: async () => {
    const state = get();
  // if (state.sources && state.sources.length > 0) return;
    set({ loading: true });
    try {
      const res = await api.get("/general/sourceList");
      set({ sources: res.data.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchBranches: async () => {
    const state = get();
  // if (state.branches && state.branches.length > 0) return;
    set({ loading: true });
    try {
      const res = await api.get("/general/branchList");
      set({ branches: res.data.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchBatch: async () => {
        const state = get();
  // if (state.batch && state.batch.length > 0) return;
    set({ loading: true });
    try {
      const res = await api.get("/general/batchList");
      // console.log(res)
      set({ batch: res.data.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  // addEnquiry: async (data) => {
  //   set({ loading: true });
  //   try {
  //     await api.post("/staff/enquiry/createEnquiry", data);
  //     // console.log(data);
  //     set({ loading: false });
  //   } catch (err: any) {
  //     set({ error: err.message, loading: false });
  //   }
  // },

addEnquiry: async (data) => {
  set({ loading: true, error: null });
  try {
    const res = await api.post("/staff/enquiry/createEnquiry", data);
    set({ loading: false });
    return res.data;
  } catch (err: any) {
    const serverMessage =
      err?.response?.data?.error ??
      err?.response?.data?.message ??
      err?.message ??
      "Submission failed";
    set({ error: serverMessage, loading: false });
     throw { ...err, serverMessage };
  }
},


  updateEnquiry: async (id, data) => {
    set({ loading: true });
    try {
      if (!data.has("student_id")) {
        data.append("student_id", id);
      }
      await api.post(`/staff/enquiry/updateEnquiry`, data, {
        headers: {
          // "Content-Type": "multipart/form-data",
          // Authorization: `Bearer ${token}`,
        },
      });
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  fetchEnquiries: async (status: number, page = 1, limit = 10) => {
    set({ loading: true });
    try {
      const res = await api.get(
        `/staff/enquiry/enquiryList?status=${status}&page=${page}&limit=${limit}`
      );
      set({
        enquiries: res.data.data,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
        loading: false,
      });
      return res.data.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
      return [];
    }
  },
  fetchStudentsDetails: async (
    status: number,
    page = 1,
    limit = 10,
    search: string | null | undefined
  ) => {
    set({ loading: true });
    try {
      const res = await api.get(
        `/staff/enquiry/studentList?status=${status}&page=${page}&limit=${limit}&search=${
          search || ""
        }`
      );
      set({
        studentDetail: res.data.data,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
        loading: false,
      });
      return res.data.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
      return [];
    }
  },
  // updateFollowUp: async (student_id: string, followup_date: string) => {
  //   set({ loading: true });
  //   try {
  //     const res = await api.put("/staff/enquiry/updateFollowup", {
  //       student_id: student_id,
  //       followup_date: followup_date,
  //     });

  //     set((state) => ({
  //       studentDetail: state.studentDetail.map((s) =>
  //         String(s.id) === String(student_id)
  //           ? { ...s, followup_date: followup_date }
  //           : s
  //       ),
  //       loading: false,
  //     }));

  //     return res.data;
  //   } catch (err: any) {
  //     set({ error: err.message, loading: false });
  //     throw err;
  //   }
  // },
  // updateFollowUps: async (data: any) => {
  //   set({ loading: true });
  //   try {
  //     const res = await api.patch("/staff/enquiry/updateFollowup", data);
  //     set({ loading: false });
  //     console.log(res.data);
  //     return res.data;
  //   } catch (err: any) {
  //     set({ error: err.message, loading: false });
  //   }
  // },
    updateFollowUp: async (student_id: string, followup_date: string) => {
  set({ loading: true, error: null });
  try {
    const res = await api.patch("/staff/enquiry/updateFollowup", {
      student_id,
      followup_date,
    });
    set({ loading: false });
    // console.log(res.data);
    return res.data;
  } catch (err: any) {
    set({ error: err.response?.data?.message || err.message, loading: false });
  }
},

  cancelEnquiry: async (studentId: string, reason: string) => {
    try {
      const res = await api.post("/staff/enquiry/cancelEnquiry", {
        student_id: studentId,
        reason,
      });

      set((state) => ({
        enquiries: state.enquiries.filter((e) => e.id !== studentId),
      }));

      return res.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || err.message);
    }
  },
  fetchStaffDashboard: async () => {
        const state = get();
  // if (state.analytics && state.analytics.length > 0) return;
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/staff/enquiry/analytics`);
      set({ analytics: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Dashboard",
        loading: false,
      });
    }
  },
  updateInstallment: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/staff/enquiry/updateInstallment", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  fetchFeeList: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/staff/enquiry/upcomingInstallment?page=${page}&limit=${limit}`
      );
      set({
        feeList: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Dashboard",
        loading: false,
      });
    }
  },
  fetchSyllabusList: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/staff/enquiry/syllabusList?page=${page}&limit=${limit}`
      );
      set({
        syllabusList: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Dashboard",
        loading: false,
      });
    }
  },
  onHold: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/staff/enquiry/updateStatus", data);
      // console.log(data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));

import api from "@/service/api";
import { toast } from "react-toastify";
import { create } from "zustand";

export interface useAdminStore {
  applications: any[];
  courses: any[];
  branches: any[];
  enquiries: any[];
  admission: any[];
  analytics: any[];
  user: any[];
  source: any[];
  payments: any[];
  role: any[];
  batch: any[];
  loading: boolean;
  error: string | null;

  fetchApplications: () => Promise<void>;
  fetchCourses: () => Promise<void>;
  fetchBranches: () => Promise<void>;
  fetchEnquiries: () => Promise<void>;
  fetchAdmission: () => Promise<void>;
  fetchUser: () => Promise<void>;
  fetchSource: () => Promise<void>;
  fetchBatch: () => Promise<void>;
  fetchRoleForUser: () => Promise<void>;
  updateEnquiry: () => Promise<void>;
  updateAdmission: () => Promise<void>;
  fetchPaymentList: () => Promise<void>;
  fetchAssignTestList: () => Promise<void>;
}

export const useAdminStore = create<any>((set) => ({
  applications: [],
  courses: [],
  branches: [],
  enquiries: [],
  admission: [],
  batch: [],
  user: [],
  payments: [],
  analytics: [],
  role: [],
  source: [],
  loading: false,
  error: null,

  fetchApplications: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/application/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        applications: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch applications",
        loading: false,
      });
    }
  },
  fetchCourses: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/course/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        courses: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch applications",
        loading: false,
      });
    }
  },
  fetchBranches: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/branch/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        branches: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch applications",
        loading: false,
      });
    }
  },
  fetchEnquiries: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/enquiry/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      // const rows = Array.isArray(res.data?.data) ? res.data.data : [];
      set({
        // enquiries: rows,
        enquiries: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch applications",
        loading: false,
      });
    }
  },
  fetchAdmission: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/student/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        admission: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Admissions",
        loading: false,
      });
    }
  },
  fetchUser: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/admin/user/list?page=${page}&limit=${limit}`);
      // console.log(res.data.data);
      set({
        user: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Admissions",
        loading: false,
      });
    }
  },
  fetchRoleForUser: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/admin/role/list`);
      // console.log(res.data.data);
      set({ role: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Admissions",
        loading: false,
      });
    }
  },
  addUser: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/user/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  fetchSource: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/source/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        source: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Admissions",
        loading: false,
      });
    }
  },
  fetchBatch: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/batch/list?page=${page}&limit=${limit}`
      );
      // console.log(res.data.data);
      set({
        batch: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Admissions",
        loading: false,
      });
    }
  },
  updateEnquiry: async (enquiry_id: number, status: number) => {
    set({ loading: true, error: null });
    try {
      const payload = { enquiry_id, status };
      const res = await api.patch("/admin/enquiry/update", payload);
      set({ loading: false });
      return res.data;
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to update enquiry",
        loading: false,
      });
      throw error;
    }
  },
  UpdateAdmission: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/student/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  UpdateCourse: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/course/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addCourses: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/course/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addBatch: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/batch/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  UpdateBatch: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/batch/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addBranch: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/branch/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  UpdateBranch: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/branch/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addSource: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/source/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  updateSource: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/source/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  addApplication: async (data: any) => {
    set({ loading: true });
    try {
      await api.post("/admin/application/create", data);
      set({ loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  updateApplication: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/application/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  updateUser: async (data: any) => {
    set({ loading: true });
    try {
      const res = await api.patch("/admin/user/update", data);
      set({ loading: false });
      // console.log(res.data);
      return res.data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  // fetchAdminDashboard: async () => {
  //   set({ loading: true, error: null });
  //   try {
  //     const res = await api.get(`/admin/analytics/list`);
  //     set({ analytics: res.data.data, loading: false });
  //     // console.log(res.data.data);
  //   } catch (error: any) {
  //     set({
  //       error: error.message || "Failed to fetch Dashboard",
  //       loading: false,
  //     });
  //   }
  // },
  fetchAdminDashboard: () => {
  set({ loading: true, error: null });
  api.get(`/admin/analytics/list`)
    .then((res) => {
      set({ analytics: res.data.data, loading: false });
      // console.log(res.data.data);
    })
    .catch((error) => {
      set({
        error: error.message || "Failed to fetch Dashboard",
        loading: false,
      });
    });
},

  fetchPaymentList: async (
    page = 1,
    limit = 10,
    time = "all",
    staff = "all"
  ) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/payment/list?page=${page}&limit=${limit}&time=${time}&staff=${staff}`
      );
      set({
        payments: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch payments",
        loading: false,
      });
    }
  },
  updateUserStatus: async (user_id: number, status: number) => {
    set({ loading: true, error: null });
    try {
      const payload = { user_id, status };
      const res = await api.patch("/admin/user/update_status", payload);
      set({ loading: false });
      return res.data;
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to update user",
        loading: false,
      });
      throw error;
    }
  },
  fetchIPAddress: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/admin/user/ip_list`);
      set({ iplist: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch IP List",
        loading: false,
      });
    }
  },
  addIPAddress: async (data: { ip: string }) => {
    set({ loading: true, error: null });
    try {
      await api.post("/admin/user/create_ip", data);
      set({ loading: false });
      return true;
    } catch (err: any) {
      set({
        error: err.response?.data?.message || err.message || "Failed to add IP",
        loading: false,
      });
      return false;
    }
  },
  deleteIPAddress: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/user/delete_ip?id=${id}`);
      set({ loading: false });
      return true;
    } catch (err: any) {
      set({
        error:
          err.response?.data?.message || err.message || "Failed to delete IP",
        loading: false,
      });
      return false;
    }
  },
  fetchLogs: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(
        `/admin/enquiry/stafflogsList?&page=${page}&limit=${limit}`
      );
      set({
        logs: res.data.data,
        loading: false,
        page: res.data.page,
        limit: res.data.limit,
        total: res.data.total,
      });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch Logs List",
        loading: false,
      });
    }
  },
    fetchAssignTestList: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get(`/admin/batch/assignlist`);
      set({ assignTest: res.data.data, loading: false });
      // console.log(res.data.data);
    } catch (error: any) {
      set({
        error: error.message || "Failed to fetch IP List",
        loading: false,
      });
    }
  },
}));

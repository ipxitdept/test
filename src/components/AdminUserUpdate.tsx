"use client";
import { useAdminStore } from "@/store/useAdminStore";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface UserStatusDetailProps {
  isOpen: boolean;
  onClose: () => void;
  userData?: any | null;
//   updateUserStatus: (userId: number, status: number) => Promise<void>;
}

export default function AdminUserUpdate({
  isOpen,
  onClose,
  userData,
//   updateUserStatus,
}: UserStatusDetailProps) {
  const [status, setStatus] = useState<any>(0);
  const [userId, setUserId] = useState<any>(userData?.id ?? "");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {updateUserStatus} = useAdminStore()
  // console.log(userData?.id)
  // console.log(userId)

//   useEffect(() => {
//     if (isOpen && userData) {
//       setUserId(userData.user_id);
//       setStatus(userData.status);
//     } else if (isOpen && !userData) {
//       setUserId(null);
//       setStatus(0);
//     }
//   }, [isOpen, userData]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (userId === null) {
      setSubmitError("User ID is missing");
      return;
    }

    setSubmitLoading(true);
    try {
      await updateUserStatus(userData?.id , status);
      toast.success("User status updated successfully");
      onClose();
    } catch (err: any) {
      setSubmitError(err?.message || "Failed to update user status");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-6 shadow-lg mx-2 md:mx-auto">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold mb-4">User Status</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            {/* <label className="block text-gray-700 font-medium mb-1">User ID</label> */}
            <input
              type="text"
              hidden
              value={userData?.id || ""}
              readOnly
              className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Status</label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
              required
            >
              <option value={0}>Inactive</option>
              <option value={1}>Active</option>
            </select>
          </div>

          {submitError && (
            <p className="text-red-600 text-sm">{submitError}</p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
              disabled={submitLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
              disabled={submitLoading}
            >
              {submitLoading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

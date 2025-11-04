"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";

interface CreateAdminUserDetailProps {
  isOpen: boolean;
  onClose: () => void;
  enquiryData?: any | null;
}

export default function AdminEnquiryUpdate({
  isOpen,
  onClose,
  enquiryData,
}: CreateAdminUserDetailProps) {
  const { updateEnquiry, fetchEnquiries } = useAdminStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [enquiryId, setEnquiryId] = useState<number | "">("");
  const [status, setStatus] = useState<number | "">("");



  useEffect(() => {
    if (isOpen) {
        if (enquiryData?.id != null) {
    setEnquiryId(Number(enquiryData.id));
  } else {
    setEnquiryId('');
  }
    //   updateEnquiry();
    }
  }, [isOpen, enquiryData]);



  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);
    if (enquiryId === "" || status === "") {
      setSubmitError("All fields are required.");
      return;
    }
    setSubmitLoading(true);
    try {
      await updateEnquiry(Number(enquiryId), Number(status));
;

      onClose();
      fetchEnquiries();
      // updateTest();
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message || err?.message || "Failed to create user"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-8 shadow-lg">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold ">Edit Enquiry Status</h2>
        <p className="text-gray-400 mb-7">Manage Enquiry Status.</p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            {/* <label className="block text-gray-700 font-medium mb-2">
              Enquiry ID
            </label> */}
            <input
              type="number"
              hidden
              value={enquiryId}
              readOnly
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none bg-gray-100 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Status
            </label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
              required
            >
              <option value="">Select status...</option>
              <option value={2}>Active</option>
              <option value={3}>Converted</option>
              <option value={4}>Cancelled</option>
              {/* Add other statuses as needed */}
            </select>
          </div>

          <div className="flex w-full justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
              disabled={submitLoading}
            >
              {submitLoading ? "Saving..." : enquiryData ? "Update" : "Create"}
            </button>
          </div>
          {submitError && (
            <div className="text-red-600 text-sm mt-2">{submitError}</div>
          )}
        </form>
      </div>
    </div>
  );
}

"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { toast } from "react-toastify";

interface CreateAdminApplicationDetailProps {
  isOpen: boolean;
  onClose: () => void;
  applicationData?: any | null;
}

export default function AdminApplicationList({
  isOpen,
  onClose,
  applicationData,
}: CreateAdminApplicationDetailProps) {
  const { error, addApplication, updateApplication, fetchApplications } = useAdminStore();
//   const { fetchBranches, branches } = useEnquiryStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [title, setTitle] = useState(applicationData?.title || "");
  const [duration, setDuration] = useState(applicationData?.branch_id || "");
  const [applicationId, setApplicationId] = useState(applicationData?.id || "");
  //   const [duration, setDuration] = useState(batchData?.duration || "");
  //   const [point, setPoint] = useState(batchData?.point || "");
  const [status, setStatus] = useState<number | "">(applicationData?.status ?? 1);

  useEffect(() => {
    if (isOpen) {
        // fetchBatch()
    //   fetchBranches();
    // console.log(applicationData)
      if (applicationData) {
        // Editing existing course; fill data
        setTitle(applicationData.title || "");
        setDuration(applicationData?.duration || "");
        setApplicationId(applicationData?.id || "");
        setStatus(applicationData.status ?? 1);
      } else {
        // Creating new course; clear fields
        setTitle("");
        setDuration("");
        setApplicationId("");
        setStatus(1);
      }
      setSubmitError(null);
    }
  }, [isOpen, applicationData]);

  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);
    // if (!title || !branchId || !offerFee || !duration || !point) {
    //   setSubmitError("All fields are required.");
    //   setSubmitLoading(false);
    //   return;
    // }
    if (!title || !duration) {
      setSubmitError("All fields are required.");
      setSubmitLoading(false);
      return;
    }

    setSubmitLoading(true);
    try {
      if (applicationData) {
        await updateApplication({
          application_id:applicationId,
          duration: duration,
          title,
          status,
        });
        toast.success("Application Updated Successfully");
      } else {
        await addApplication({
          title:title,
          duration: Number(duration),
        });
        toast.success("Application Created Successfully");
      }
      onClose();
      fetchApplications();

    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to create courses"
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
        <h2 className="text-xl font-semibold ">
          {applicationData ? "Edit Application" : "Create Application"}
        </h2>
        <p className="text-gray-400 mb-7">
          Manage application details and permissions.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Title
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            {/* {loading && <p>Loading...</p>} */}
            {error && <p className="text-red-600">{error}</p>}
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Duration
            </label>
            <input
                  type="number"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
            />
          </div>
          {applicationData && (
            <>
              <div>
                {/* <label className="block text-gray-700 font-medium mb-2">
                  Batch_ID
                </label> */}
                <input
                  // type="number"
                  type="hidden"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                  value={applicationId}
                  onChange={(e) => setApplicationId(e.target.value)}
                  required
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
                  <option value={1}>Active</option>
                  <option value={0}>Inactive</option>
                </select>
              </div>
            </>
          )}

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
              {submitLoading ? "Saving..." : applicationData ? "Update" : "Create"}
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

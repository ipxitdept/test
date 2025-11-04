"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { toast } from "react-toastify";

interface CreateAdminSourceDetailProps {
  isOpen: boolean;
  onClose: () => void;
  sourceData?: any | null;
}

export default function AdminSourceList({
  isOpen,
  onClose,
  sourceData,
}: CreateAdminSourceDetailProps) {
  const { error, addSource, updateSource, fetchSource} = useAdminStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [title, setTitle] = useState(sourceData?.name || "");
const [branchId, setBranchId] = useState<number | "">(sourceData?.branch_id ?? "")
//   const [batchId, setBatchId] = useState(branchData?.id || "");
  //   const [duration, setDuration] = useState(batchData?.duration || "");
  //   const [point, setPoint] = useState(batchData?.point || "");
  const [status, setStatus] = useState<number | "">(sourceData?.status ?? 1);

  useEffect(() => {
    if (isOpen) {
    //   fetchBranches();
    // console.log(sourceData)
      if (sourceData) {
        // Editing existing course; fill data
        setTitle(sourceData.name || "");
        setBranchId(sourceData.id || "");
        setStatus(sourceData.status ?? 1);
      } else {
        setTitle("");
        setBranchId("");
        setStatus(1);
      }
      setSubmitError(null);
    }
  }, [isOpen, sourceData]);

  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);
    if (!title) {
      setSubmitError("All fields are required.");
      setSubmitLoading(false);
      return;
    }

    setSubmitLoading(true);
    try {
      if (sourceData) {
        await updateSource({
        name:title,
        source_id:branchId,
          status:status,
        });
        toast.success("Branch Updated Successfully");
      } else {
        await addSource({
          name:title,
        });
        toast.success("Branch Created Successfully");
      }
      onClose();
      fetchSource();
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to create branch"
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
          {sourceData ? "Edit Source" : "Create Source"}
        </h2>
        <p className="text-gray-400 mb-7">
          Manage source details and status.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Source Name
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              //   placeholder="15"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            {/* {loading && <p>Loading...</p>} */}
            {error && <p className="text-red-600">{error}</p>}
          </div>
          {sourceData && (
            <>
              <div>
                {/* <label className="block text-gray-700 font-medium mb-2">
                  Branch ID
                </label> */}
                <input
                  type="number"
                  hidden
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                  value={branchId}
                  onChange={(e) => setBranchId(Number(e.target.value))}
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
              {submitLoading ? "Saving..." : sourceData ? "Update" : "Create"}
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

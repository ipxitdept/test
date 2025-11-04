"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { toast } from "react-toastify";

interface CreateAdminBatchDetailProps {
  isOpen: boolean;
  onClose: () => void;
  batchData?: any | null;
}

export default function AdminBatchList({
  isOpen,
  onClose,
  batchData,
}: CreateAdminBatchDetailProps) {
  const { error, addBatch, UpdateBatch, fetchBatch } = useAdminStore();
  const { fetchBranches, branches } = useEnquiryStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [title, setTitle] = useState(batchData?.title || "");
  const [branchId, setBranchId] = useState(batchData?.branch_id || "");
  const [batchId, setBatchId] = useState(batchData?.id || "");
  //   const [duration, setDuration] = useState(batchData?.duration || "");
  //   const [point, setPoint] = useState(batchData?.point || "");
  const [status, setStatus] = useState<number | "">(batchData?.status ?? 1);

  useEffect(() => {
    if (isOpen) {
        fetchBatch()
      fetchBranches();
      if (batchData) {
        // Editing existing course; fill data
        setTitle(batchData.title || "");
        setBranchId(batchData.branch_id || "");
        setBatchId(batchData?.id || "");
        setStatus(batchData.status ?? 1);
      } else {
        // Creating new course; clear fields
        setTitle("");
        setBranchId("");
        setBatchId("");
        setStatus(1);
      }
      setSubmitError(null);
    }
  }, [isOpen, batchData, fetchBranches, fetchBatch]);

  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);
    // if (!title || !branchId || !offerFee || !duration || !point) {
    //   setSubmitError("All fields are required.");
    //   setSubmitLoading(false);
    //   return;
    // }
    if (!title || !branchId) {
      setSubmitError("All fields are required.");
      setSubmitLoading(false);
      return;
    }

    setSubmitLoading(true);
    try {
      if (batchData) {
        await UpdateBatch({
          batchId,
          branch_id: branchId,
          title,
          status,
        });
        toast.success("Course Updated Successfully");
      } else {
        // Create mode
        await addBatch({
          title,
          branch_id: branchId,
        });
        toast.success("Course Created Successfully");
      }
      onClose();
      fetchBatch();
      // updateTest();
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
          {batchData ? "Edit Batch" : "Create Batch"}
        </h2>
        <p className="text-gray-400 mb-7">
          Manage batch details and permissions.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Title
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
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Branch
            </label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              required
            >
              <option value="">Select Branch</option>
              {branches?.map((b: any) =>  { 
                return <option key={b.id} value={b.id}>
                  {b.title || b.name}
                </option>
                
              })}
            </select>
          </div>
          {batchData && (
            <>
              <div>
                {/* <label className="block text-gray-700 font-medium mb-2">
                  Batch_ID
                </label> */}
                <input
                  type="number"
                  hidden
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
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
              {submitLoading ? "Saving..." : batchData ? "Update" : "Create"}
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

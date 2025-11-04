"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface CreateSyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
  testData?: {
    syllabus_id?: number;
    application_id?: number;
    assign_batch_id?: number;
    start_date?: string;
    is_completed?: number;
    [key: string]: any;
  } | null;
  onSuccess: any;
}

export default function CreateSyllabusModal({
  isOpen,
  onClose,
  testData,
  onSuccess,
}: CreateSyllabusModalProps) {
  const { applications, fetchApplications } = useAdminStore();
  const { assigntestList, fetchTestsList, addSyllabus, updateSyllabus } =
    useTeacherStore();

  const [applicationId, setApplicationId] = useState<string>("");
  const [assignBatchId, setAssignBatchId] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [isCompleted, setIsCompleted] = useState<number>(0);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // useEffect(() => {
  //   if (testData) {
  //     // console.log("New testData:", testData);
  //   }
  // }, [testData]);


  useEffect(() => {
    if (!isOpen) return;

    fetchApplications();
    fetchTestsList();

    if (testData) {
      setApplicationId(
        testData.application_id ? String(testData.application_id) : ""
      );
      setAssignBatchId(
        testData.assign_batch_id ? String(testData.assign_batch_id) : ""
      );
      //   setStartDate(testData.start_date ?? "");
      if (testData.start_date) {
        const dateOnly = testData.start_date.split(" ")[0];
        setStartDate(dateOnly);
      } else {
        setStartDate("");
      }
      //   setIsCompleted(testData.is_completed ?? 0);
      setIsCompleted(Number(testData.is_completed ?? 0));
      if (!testData.syllabus_id && testData.id) {
        testData.syllabus_id = testData.id;
      }
    } else {
      setApplicationId("");
      setAssignBatchId("");
      setStartDate("");
      setIsCompleted(0);
    }
  }, [isOpen, testData, fetchApplications, fetchTestsList]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!applicationId || !assignBatchId || !startDate) {
      setSubmitError("All fields are required.");
      return;
    }

    setSubmitLoading(true);
    try {
      if (testData && (testData.syllabus_id || testData.id)) {
        await updateSyllabus({
          syllabus_id: Number(testData.syllabus_id),
          application_id: Number(applicationId),
          assign_batch_id: Number(assignBatchId),
          start_date: startDate,
          is_completed: Number(isCompleted),
        });
        toast.success("Syllabus updated successfully!");
      } else {
        await addSyllabus({
          application_id: Number(applicationId),
          assign_batch_id: Number(assignBatchId),
          start_date: startDate,
          // is_completed: Number(isCompleted),
        });
        toast.success("Syllabus created successfully!");
      }
      if (onSuccess) await onSuccess();
      //   await fetchTestsList();
      onClose();
      // Optionally, refresh syllabus list here if needed
    } catch (err: any) {
      setSubmitError(err?.message || "Failed to save syllabus");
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
        <h2 className="text-xl font-semibold mb-7">
          {testData ? "Update Syllabus" : "Create Syllabus"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Application Select */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Application
            </label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              required
            >
              <option value="">Select Application...</option>
              {applications.map((app: any) => (
                <option key={app.id} value={String(app.id)}>
                  {app.title}
                </option>
              ))}
            </select>
          </div>

          {/* Assign Batch Select */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Assign to Batch
            </label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={assignBatchId}
              onChange={(e) => setAssignBatchId(e.target.value)}
              required
            >
              <option value="">Select Batch...</option>
              {assigntestList.map((batch: any) => (
                <option
                  key={batch.id ?? batch.batch_id}
                  value={String(batch.id ?? batch.batch_id)}
                >
                  {batch.batch_name ?? batch.name ?? "Batch"}
                </option>
              ))}
            </select>
          </div>

          {/* Start Date Picker */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Start Date
            </label>
            <input
              type="date"
              className={`w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300 ${
                testData
                  ? "bg-gray-200 border-gray-300 cursor-not-allowed"
                  : "border-gray-300"
              }`}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              disabled={!!testData}
              required
            />
          </div>

          {/* Is Completed Input */}
          <div>
            {/* <label className="block text-gray-700 font-medium mb-2">Completed %</label> */}
            <input
              type="number"
              min={0}
              hidden
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={isCompleted}
              //   onChange={(e) => setIsCompleted(Number(e.target.value))}
              onChange={(e) =>
                setIsCompleted(
                  e.target.value === "" ? 0 : Number(e.target.value)
                )
              }
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitLoading}
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
            >
              {submitLoading ? "Saving..." : testData ? "Update" : "Create"}
            </button>
          </div>

          {submitError && (
            <p className="text-red-600 text-sm mt-2">{submitError}</p>
          )}
        </form>
      </div>
    </div>
  );
}

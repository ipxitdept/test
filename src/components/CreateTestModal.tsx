"use client";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";

interface CreateTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testData?: any | null;
}

export default function CreateTestModal({ isOpen, onClose, testData }: CreateTestModalProps) {
  const {
    applications,
    fetchApplications,
    loading,
    error,
    createTest,
    fetchTests,
    updateTest,
    fetchTestsList,
    assigntestList,
  } = useTeacherStore();
  const { batch, fetchBatch } = useEnquiryStore();

  const [selectedAppId, setSelectedAppId] = useState<string>("");
  const [level, setLevel] = useState<string>("Basic");
  const [assignBatch, setAssignBatch] = useState<string>("");
  const [duration, setDuration] = useState<string>("15");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);


  useEffect(() => {
    if (!isOpen) return;

    fetchApplications();
    fetchTestsList();
    fetchBatch();

    if (testData) {
      const appId = testData.application_id ?? testData.application?.id ?? testData.id ?? null;
      const dur = testData.duration ?? null;
      const lvl = testData.lavel ?? testData.level ?? "Basic";

      setSelectedAppId(appId !== null ? String(appId) : "");
      setLevel(lvl);
      setDuration(dur !== null ? String(dur) : "");
    } else {
      setSelectedAppId("");
      setLevel("Basic");
      setDuration("");
      setAssignBatch("");
    }
  }, [isOpen, testData]);


  useEffect(() => {
    if (!isOpen || !testData) return;
    if (!Array.isArray(assigntestList) || assigntestList.length === 0) return;

    const targetIds = [
      testData.assign_batch,
      testData.assignBatch,
      testData.batch,
      testData.batch_id,
      testData.batchId,
    ].filter(Boolean).map((v) => String(v));



    let matchedValue: string | null = null;

    for (const opt of assigntestList) {
      const optIds = [
        opt.id,
        opt.batch_id,
        opt.batchId,
        opt.assign_batch,
        opt.assignBatch,
        opt.batch,
      ].filter(Boolean).map((v: any) => String(v));

      if (optIds.some((oid: string) => targetIds.includes(oid))) {
        matchedValue = optIds[0];
        if (opt.id !== undefined) matchedValue = String(opt.id);
        else if (opt.batch_id !== undefined) matchedValue = String(opt.batch_id);
        break;
      }
    }

    if (matchedValue) {
      setAssignBatch(matchedValue);
      return;
    }
  }, [isOpen, assigntestList, testData]);

  // useEffect(() => {
  //   if (!selectedAppId) return;
  //   const selectedApp = applications.find((app: any) => String(app.id) === String(selectedAppId));
  //   if (selectedApp) {
  //     setDuration(selectedApp.duration !== undefined ? String(selectedApp.duration) : "");
  //   }
  // }, [selectedAppId, applications]);
  useEffect(() => {
  if (isOpen) {
    setDuration("15");
  }
}, [isOpen]);


  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);

    if (!selectedAppId || !level || !duration || !assignBatch) {
      setSubmitError("All fields are required.");
      return;
    }
    setSubmitLoading(true);
    try {
      if (testData) {
        const testId = testData.test_id ?? testData.id;
        await updateTest({
          test_id: Number(testId),
          application_id: Number(selectedAppId),
          lavel: level,
          duration: Number(duration),
          assign_batch: Number(assignBatch),
          status: testData.status ?? 1,
        });
      } else {
        await createTest({
          application_id: Number(selectedAppId),
          lavel: level,
          duration: Number(duration),
          assign_batch: Number(assignBatch),
        });
      }
      await fetchTests();
      onClose();
    } catch (err: any) {
      setSubmitError(err?.response?.data?.message || err?.message || "Failed to create/update test");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-8 shadow-lg">
        <button className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h2 className="text-xl font-semibold mb-7">{testData ? "Update Test" : "Create Test"}</h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Application (Test Name)</label>
            <select
              value={selectedAppId}
              onChange={(e) => setSelectedAppId(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              required
            >
              <option value="">Select Application...</option>
              {applications.map((app: any) => (
                <option key={app.id} value={String(app.id)}>{app.title}</option>
              ))}
            </select>
            {error && <p className="text-red-600">{error}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Test Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              required
            >
              <option value="Basic">Basic</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Duration (minutes)</label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none bg-gray-100 "
              placeholder="15"
              value={duration}
              disabled
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Assign to Batches</label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={assignBatch}
              onChange={(e) => setAssignBatch(e.target.value)}
              required
            >
              <option value="">Select Batch...</option>
              {assigntestList.map((option: any) => (
                <option key={option.id ?? option.batch_id ?? option.batch} value={String(option.id ?? option.batch_id ?? option.batch)}>
                  {option.batch_name ?? option.name ?? option.batch_name_text ?? "Batch"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex w-full justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100">
              Cancel
            </button>
            <button type="submit" className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer" disabled={submitLoading}>
              {submitLoading ? "Saving..." : testData ? "Update" : "Create"}
            </button>
          </div>

          {submitError && <div className="text-red-600 text-sm mt-2">{submitError}</div>}
        </form>
      </div>
    </div>
  );
}

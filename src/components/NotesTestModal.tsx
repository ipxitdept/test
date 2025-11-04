"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { useTeacherStore } from "@/store/useTeacherStore";
import { toast } from "react-toastify";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";
import { useEnquiryStore } from "@/store/useEnquiryStore";

interface CreateNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  testData?: any | null;
}

export default function NotesTestModal({
  isOpen,
  onClose,
  testData,
}: CreateNoteModalProps) {
  const {
    createNotes,
    fetchNotes,
    updateNotes,
    applications,
    assigntestList,
    fetchTestsList,
    fetchApplications,
  } = useTeacherStore();
  const { fetchBatch, batch, branches, fetchBranches } = useEnquiryStore();
  // console.log(testData);
  // const [branch, setBranch] = useState("");
  const [branch, setBranch] = useState<number>(0);
  const [batchs, setBatchs] = useState<number>(0);
  const [application, setApplication] = useState<number>(0);
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const selectedBatch = assigntestList.find(
    (bt: any) => bt.batch_id === String(batchs)
  );

  // console.log(application)
  useEffect(() => {
    if (isOpen) {
      fetchApplications();
      fetchBatch();
      fetchBranches();
      fetchTestsList();
      if (testData) {
        setBranch(testData?.branch_id || 0);
        setBatchs(testData?.batch_id || 0);
        setApplication(testData?.application_id || 0);
        setTopic(testData?.topic || "");
        setContent(testData.content || "");
      } else {
        setBranch(0);
        setBatchs(0);
        setApplication(0);
        setTopic("");
        setContent("");
      }
    }
  }, [
    isOpen,
    fetchApplications,
    fetchBatch,
    fetchBranches,
    testData,
    fetchTestsList,
  ]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      if (testData) {
        await updateNotes({
          notes_id: testData.id,
          application_id: Number(application),
          topic: topic,
          branch_id: branch,
          batch_id: selectedBatch.batch_id,
          status: testData.status ?? 1,
          content: content,
        });
        onClose();
        fetchNotes();
      } else {
        await createNotes({
          branch_id: branch,
          application_id: application,
          batch_id: selectedBatch.batch_id,
          topic,
          content,
        });
        onClose();
        fetchNotes();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to create notes");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-2xl max-h-[100vh] bg-white rounded-xl p-6 shadow-lg flex flex-col">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold mb-1">Create New Note</h2>
        <p className="mb-7 text-gray-600">
          Fill in the details and write your note content below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-auto space-y-5"
          id="notesForm"
        >
          {/* Branch */}
          <div className="flex flex-col lg:flex-row lg:space-x-4 space-y-4 lg:space-y-0">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-2">
                Branch
              </label>
              <select
                className="w-full border border-gray-300 rounded-md px-4 py-2"
                value={branch}
                onChange={(e) => setBranch(Number(e.target.value))}
                required
              >
                <option value="">Select Branch</option>
                {branches.map((br: any) => (
                  <option key={br.id} value={br.id}>
                    {br.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-2">
                Batch
              </label>
              <select
                className="w-full border border-gray-300 rounded-md px-4 py-2"
                value={batchs}
                onChange={(e) => setBatchs(Number(e.target.value))}
                required
              >
                <option value={0}>Select Batch</option>
                {assigntestList.map((bt: any) => (
                  <option key={bt.id} value={bt.batch_id}>
                    {bt.batch_name}
                  </option>
                ))}
              </select>
            </div>

            {/* Application */}
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-2">
                Application
              </label>
              <select
                className="w-full border border-gray-300 rounded-md px-4 py-2"
                value={application}
                onChange={(e) => setApplication(Number(e.target.value))}
                required
              >
                <option value={0}>Select Application</option>
                {applications.map((app: any) => (
                  <option key={app.id} value={app.id}>
                    {app.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Batch */}

          {/* Topic */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Topic
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2"
              placeholder="Enter note topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
          </div>

          {/* Content */}
          <div className="flex flex-col h-60">
            <label className="block text-gray-700 font-medium mb-2">
              Content
            </label>
            <div className="flex-1 overflow-auto border border-gray-300 rounded-md">
              <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                className="h-full"
              />
            </div>
          </div>

          <div className="flex w-full justify-end gap-3 pt-4 border-t border-gray-200 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 bg-white text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="notesForm"
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
              disabled={submitLoading}
            >
              {submitLoading ? "Saving..." : testData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

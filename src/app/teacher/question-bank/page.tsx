"use client";
import CreateQuestionModal from "@/components/CreateQuestionModal";
import CreateTestModal from "@/components/CreateTestModal";
import QuizViewer from "@/components/QuizViewer";
import {
  applicationDetail,
  TestDetail,
  useTeacherStore,
} from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#0A400C",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
    },
  },
  cells: {
    style: {
      fontSize: "14px",
      padding: "10px",
    },
  },
  rows: {
    style: {
      backgroundColor: "#FEFAE0",
      minHeight: "50px",
    },
  },
};

const page = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState<any | null>(null);
  const { createQuestion, tests, fetchTests } = useTeacherStore();

  useEffect(() => {
    fetchTests();
  }, [fetchTests]);
  useEffect(() => {
    document.title = `Questions-Bank | Teacher`;
  }, []);

  const handleChange = (e: any) => {
    const testId = e.target.value;
    const test = tests.find((t: any) => t.id.toString() === testId);
    setSelectedTest(test ?? null);
  };

  const openModalForSelectedTest = () => {
    if (!selectedTest) {
      alert("Please select a test first");
      return;
    }
    setModalOpen(true);
  };
  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        {/* <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto"> */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
          <div className="px-4 text-center md:text-left flex-1">
            <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
              <MdAccessTime /> Test Management
            </h1>
            <p className="text-gray-600 px-5 mt-2 text-sm">
              View the selected test questions and answer.
            </p>
          </div>

          <select
            className="border rounded p-2 bg-gray-200"
            onChange={handleChange}
            value={selectedTest?.id || ""}
          >
            <option value="" disabled>
              Select a Test (Application - Batch)
            </option>
            {tests.map((test: any) => (
              <option key={test.id} value={test.id}>
                {test.application} - {test.batch}
              </option>
            ))}
          </select>
        </div>
        <QuizViewer testId={selectedTest?.id ?? null} />
      </div>

      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
    </div>
  );
};

export default page;

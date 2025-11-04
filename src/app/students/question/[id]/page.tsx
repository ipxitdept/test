"use client";

import React, { useEffect } from "react";
import { useStudentStore } from "@/store/useStudentStore";
import { useParams } from "next/navigation";
import { MdAccessTime } from "react-icons/md";
import { FaUserAlt } from "react-icons/fa";

const Page = () => {
  const { fetchResultList, resultList,loading } = useStudentStore();
  // console.log(resultList);
  const params = useParams();
  const testId = params?.id;
    useEffect(() => {
      document.title = `Question || Student`;
    }, []);

  function getTotalTime(start: string, end: string) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffMs = endDate.getTime() - startDate.getTime();

    const diffSec = Math.floor(diffMs / 1000);
    const minutes = Math.floor(diffSec / 60);
    const seconds = diffSec % 60;

    return `${minutes}m ${seconds}s`;
  }

  useEffect(() => {
    if (testId) {
      fetchResultList(testId);
    }
  }, [fetchResultList, testId]);

    if (!resultList || resultList.length === 0) {
      return (
        <div className="text-center text-gray-500 py-6 text-lg">
          <div className="text-4xl flex justify-center items-center py-4">
            <FaUserAlt />
          </div>
          <h6>No Test Question found</h6>
          <p className="text-gray-400">Only admission taken student will be visible here</p>
        </div>
      );
    }

    if (loading) {
  return (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
}

  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
          <div className="px-4 text-center md:text-left flex-1">
            <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3 items-center">
              <MdAccessTime /> Test Analytics
            </h1>
            <p className="text-gray-600 px-5 mt-2 text-sm">
              View the selected test questions and answer.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 mt-6 justify-center">
          {resultList?.map((attempt: any, index: any) => (
            <div
              key={attempt.id}
              className="max-w-xs bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="font-bold text-pink-600 text-xl">
                    {index + 1}
                  </span>
                </div>
                {/* <button className="text-gray-400 hover:text-gray-700 text-xs border px-2 py-1 rounded">
                  Save
                </button> */}
              </div>
              {/* <div className="text-sm text-gray-500">User {attempt.user_id} · {attempt.created_at}</div> */}
              <h2 className="text-lg font-bold">Test Attempt</h2>
              <div className="flex flex-col gap-2 mb-4">
                <div className="flex gap-2">
                  <span className="bg-gray-200 text-xs px-2 py-1 rounded">
                    {`${attempt.total_question} Total`} Questions
                  </span>
                  <span className="bg-blue-100 text-xs px-2 py-1 rounded">
                    {`${attempt.correct_answer} `} Correct
                  </span>
                </div>
                <div>
                  <span className="bg-red-100 text-xs px-2 py-1 rounded">
                    {`${attempt.total_question - attempt.correct_answer}`} Wrong
                  </span>
                </div>
              </div>

              <div className="flex gap-2 mb-2 text-md text-gray-700">
                <span>
                  Total Time:{" "}
                  <b className="text-black">{getTotalTime(attempt.start_time, attempt.end_time)}</b>
                </span>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded ${
                  attempt.status === "1"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {attempt.status === "1" ? "Completed" : "Incomplete"}
              </span>
              <div className="flex items-center justify-between border-t pt-4 mt-4">
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    #{attempt.test_id}
                  </div>
                  <div className="text-xs text-gray-400">
                    {attempt.created_at}
                  </div>
                </div>
                {/* <button className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 text-sm">
                  View Details
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;

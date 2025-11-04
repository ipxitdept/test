"use client";
import { useParams, useRouter } from "next/navigation";
import React from "react";

const TestAttempted = () => {
  const params = useParams();
  const router = useRouter();
  const testId = params?.id;

  return (
        <div className="flex flex-col items-center bg-gray-50 min-h-screen p-6">
      <div className="bg-white pb-5 w-full px-6 sm:px-10 max-w-7xl mx-auto rounded-md shadow-md">
        {/* Heading Section */}
        <div className="py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold tracking-normal">Test Already Attempted</h2>
          <p className="text-gray-500 mt-1">You have already attempted this test</p>
        </div>
      <button
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => router.push("/students/test")}
      >
        Back to Test List
      </button>
    </div>
    </div>
  );
};

export default TestAttempted;

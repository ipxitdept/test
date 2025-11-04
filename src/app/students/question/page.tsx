"use client";
import { useStudentStore } from "@/store/useStudentStore";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface Test {
  id: string;
  test_name: string;
  lavel: string;
  duration: string;
  teacher_name: string;
}

const borderColors = [
  "border-red-400 hover:bg-red-400 hover:text-white",
  "border-green-400 hover:bg-green-400 hover:text-white",
  "border-purple-400 hover:bg-purple-400 hover:text-white",
  "border-blue-400 hover:bg-blue-400 hover:text-white",
  "border-lime-400 hover:bg-lime-400 hover:text-white",
];

const TestList: React.FC = () => {
  const router = useRouter();
  const { fetchTestList, test } = useStudentStore();
  useEffect(() => {
    document.title = `Question || Student`;
  }, []);
  useEffect(() => {
    fetchTestList();
  }, [fetchTestList]);
    // console.log(test)

  // const handleTestClick = (testId: string) => {
  //   router.push(`/students/question/${testId}`);
  // };

//     const handleTestClick = (testId: string, hasAttempted: string) => {
//   if (hasAttempted === "1") {
//     // Redirect to attempted test page or show a message
//     router.push(`/students/question/${testId}`);
//   } else {
//     router.push(`/students/test-notattempted/${testId}`);
//   }
// };
const handleTestClick = (testId: string) => {
  router.push(`/students/question/${testId}`);
};

  return (
    <div className="flex flex-col items-center bg-gray-50 min-h-screen p-6">
      <div className="bg-white pb-5 w-full px-6 sm:px-10 max-w-7xl mx-auto rounded-md shadow-md">
        {/* Heading Section */}
        <div className="py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold tracking-normal">Tests Analytics</h2>
          <p className="text-gray-500 mt-1">A log of all tests</p>
        </div>

        {/* Cards Container */}
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {test.map((item: Test & { has_attempted: string }, idx: number) => {
            const colorClass = borderColors[idx % borderColors.length];
            return (
              <li
                key={`${item.id}-${idx}`}
                className={`cursor-pointer p-5 rounded-md transition border ${colorClass}`}
                // onClick={() => handleTestClick(item.id, item.has_attempted)}
                onClick={() => handleTestClick(item.id)}
              >
                <h3 className="text-lg font-semibold">{idx + 1} - {item.test_name}</h3>
                <p className="text-sm mt-1">
                  Level: <span className="font-medium">{item.lavel}</span>
                  {" | "}Duration: <span className="font-medium">{item.duration} mins</span>
                  {" | "}Teacher: <span className="font-medium">{item.teacher_name}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default TestList;

"use client";
import React, { useEffect, useState } from "react";
import { useTeacherStore } from "@/store/useTeacherStore";
import { IoBookOutline } from "react-icons/io5";

interface QuizViewerProps {
  testId: number | null;
}

const QuizViewer = ({ testId }: QuizViewerProps) => {
  const fetchQuizDetail = useTeacherStore((state) => state.fetchQuizDetail);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!testId) {
      setQuestions([]);
      return;
    }

    const loadQuestions = async () => {
      setLoading(true);
      try {
        const data = await fetchQuizDetail(testId.toString());
        setQuestions(data || []);
      } catch (error) {
        // console.error("Error fetching questions:", error);
        setQuestions([]);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [testId, fetchQuizDetail]);

  if (!testId)
    return (
      <div className="text-center text-gray-500 py-6 text-lg">
                    <div className="text-4xl flex justify-center items-center py-4">
                      <IoBookOutline />
                    </div>
                    <h6>No active test found</h6>
                    <p className="text-gray-400">Select test from dropdown</p>
                  </div>
    );

  if (loading) return <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>;

  if (questions.length === 0)
    return (
      <p className="mt-6 text-center">No questions available for this test.</p>
    );

  return (
    <div className="mt-6 space-y-6 max-w-3xl w-full mx-auto mb-5">
      {questions.map((q,ind) => {
        const totalOptions = Number(q.total_option);
        const correctIndex = Number(q.answer) - 1;
        const options = [];
        for (let i = 1; i <= totalOptions; i++) {
          options.push(q[`option_${i}`] || "");
        }
        return (
          <div
            key={q.id}
            className="p-4 rounded  border border-gray-300 shadow-sm"
          >
            <p className="font-semibold mb-4 text-black flex items-center">
              <span className="text-green-600 font-bold mr-2">{ind + 1}.</span>
              {q.question}
            </p>
            <div className="space-y-2">
              {options.map((opt, idx) =>
                opt ? (
                  <div
                    key={idx}
                    className={`border rounded-lg p-3 select-none ${
                      idx === correctIndex
                        ? "border-green-700 bg-green-100 font-bold text-green-800"
                        : "border-gray-300 bg-white text-gray-800"
                    }`}
                  >
                    {opt}
                  </div>
                ) : null
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default QuizViewer;

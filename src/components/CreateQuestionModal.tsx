"use client";
import React, { useEffect, useState } from "react";
import { useTeacherStore } from "@/store/useTeacherStore";
import { CreateQuestionPayload } from "@/store/useTeacherStore";
import { toast } from "react-toastify";
// import { buildCreateQuestionPayload } from "@/utils/buildCreateQuestionPayload";
interface CreateQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  testData?: any | null;
  stayOpenAfterCreate?: boolean;
}

export default function CreateQuestionModal({
  isOpen,
  onClose,
  testData,
  stayOpenAfterCreate = false,
}: CreateQuizModalProps) {
  const { createQuestion, loading } = useTeacherStore();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<string[]>(["", "", "", ""]);
  const [answer, setAnswer] = useState<number>(1);
  const [testId, setTestId] = useState<number>(0);

  useEffect(() => {
    setTestId(testData?.id ?? 0);
    if (isOpen) {
      setQuestion("");
      setOptions(["", "", "", ""]);
      setAnswer(1);
    }
  }, [testData, isOpen]);

  const handleOptionChange = (i: number, v: string) =>
    setOptions((prev) => prev.map((o, idx) => (idx === i ? v : o)));

  const setTotal = (n: number) =>
    setOptions((prev) => {
      const next = [...prev];
      if (n > next.length) while (next.length < n) next.push("");
      else next.length = n;
      if (answer > n) setAnswer(1);
      return next;
    });
  if (!isOpen) return null;

  const doSubmit = async (keepOpen: boolean) => {
    // e.preventDefault();
    if (!testId) return toast.error("Missing test id");
    if (!question.trim()) return toast.error("Question is required");
    if (options.length < 2) return toast.error("At least 2 options required");
    if (options.some((o) => !o.trim()))
      return toast.error("All options required");
    if (answer < 1 || answer > options.length)
      return toast.error("Pick valid answer");

    const payload: any = {
      test_id: Number(testId),
      question: question.trim(),
      //   total_option: options.map((o) => o.trim()),
      total_option: options.length,
      //   answerIndex1Based: answer,
      option_1: options[0].trim(),
      option_2: options[1].trim(),
      answer: Number(answer),
    };
    // if (options[2]) payload.option_3 = options[2].trim();
    // if (options[3]) payload.option_4 = options[3].trim();
    // if (options[4]) payload.option_5 = options[4].trim();
    for (let i = 0; i < options.length; i++) {
      payload[`option_${i + 1}`] = options[i].trim();
    }
    await createQuestion(payload);
    // setQuestion("");
    // setOptions(["", ""]);
    // setAnswer(1);

    // onClose();

    if (keepOpen) {
      setQuestion("");
      setOptions(["", "", "", ""]);
      setAnswer(1);
      toast.success("Question added. You can add another.");
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl p-8 shadow-lg">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            doSubmit(false);
          }}
          className="space-y-6"
        >
          <div>
            <label className="block text-base sm:text-lg font-medium mb-1">
              Question
            </label>
            <textarea
              className="w-full border rounded-lg px-3 py-2 text-sm sm:text-base"
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-base font-medium mb-1">
                Total Options
              </label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm"
                value={options.length}
                onChange={(e) => setTotal(Number(e.target.value))}
              >
                {[2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              {/* <label className="block text-base font-medium mb-1">
                Correct Answer
              </label> */}
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm"
                value={answer}
                hidden
                onChange={(e) => setAnswer(Number(e.target.value))}
              >
                {Array.from({ length: options.length }, (_, i) => i + 1).map(
                  (n) => (
                    <option key={n} value={n}>
                      Option {n}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-base font-medium">Options</label>
            {options.map((opt, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-2"
              >
                <span className="w-full sm:w-24 text-sm sm:text-base">
                  Option {i + 1}
                </span>
                <input
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`Enter option ${i + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-between gap-2">
            {stayOpenAfterCreate && (
              <button
                type="button"
                onClick={() => doSubmit(true)}
                disabled={loading}
                className="border rounded-lg px-6 py-2 w-full sm:w-auto disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save & Add Another"}
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="bg-[#121829] text-white rounded-lg px-6 py-2 w-full sm:w-auto disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save & Close"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

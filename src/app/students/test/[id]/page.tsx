"use client";
import React, { useState, useEffect, useRef } from "react";
import { useStudentStore } from "@/store/useStudentStore";
import { useParams } from "next/navigation";
import { FaUserAlt } from "react-icons/fa";

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const QuizCard = () => {
  const { fetchTestQuestion, testQuestion, submitTestQuestion, loading } =
    useStudentStore();
  const [qIndex, setQIndex] = useState(0);
  const params = useParams();
  const testId = params?.id;
  const [selected, setSelected] = useState<number | null>(null);

  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<
    { text: string; originalIndex: number }[]
  >([]);

  const durationMinutes = 15;
  const LOCAL_STORAGE_KEY = `quiz_timer_${testId}`;

  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [startTime, setStartTime] = useState<string>("");

  useEffect(() => {
    document.title = `Test || Student`;
  }, []);

  useEffect(() => {
    if (!testId) return;

    const savedEndTimeStr = localStorage.getItem(LOCAL_STORAGE_KEY);
    const now = Date.now();

    if (savedEndTimeStr) {
      const savedEndTime = parseInt(savedEndTimeStr, 10);
      const diffSeconds = Math.floor((savedEndTime - now) / 1000);

      if (diffSeconds > 0) {
        setTimeLeft(diffSeconds);
      } else {
        setTimeLeft(0);
      }
    } else {
      const endTime = now + durationMinutes * 60 * 1000;
      localStorage.setItem(LOCAL_STORAGE_KEY, endTime.toString());
      setTimeLeft(durationMinutes * 60);
    }
  }, [testId, durationMinutes]);

  useEffect(() => {
    if (!testId) return;
    const nowStr = new Date().toISOString().slice(0, 19).replace("T", " ");
    setStartTime(nowStr);
    fetchTestQuestion(testId);
  }, [fetchTestQuestion, testId]);

  useEffect(() => {
    if (timeLeft === null) return;

    if (timeLeft === 0) {
      finishTest();
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      return;
    }

    timerRef.current = window.setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timeLeft]);

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return "--:--";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (testId) {
      fetchTestQuestion(testId);
    }
  }, [fetchTestQuestion, testId]);

  useEffect(() => {
    if (selected !== null) {
      const currentQuestionId = testQuestion[qIndex]?.id;
      if (currentQuestionId) {
        setAnswers((prev) => ({ ...prev, [currentQuestionId]: selected }));
      }
    }
  }, [selected, qIndex, testQuestion]);

  useEffect(() => {
    if (!testQuestion || testQuestion.length === 0) return;

    const current = testQuestion[qIndex];

    // Gather available options and remember their original index (for checking answer)
    const optionsArray = [
      { text: current.option_1, originalIndex: 1 },
      { text: current.option_2, originalIndex: 2 },
      { text: current.option_3, originalIndex: 3 },
      { text: current.option_4, originalIndex: 4 },
    ].filter((opt) => opt.text !== null && opt.text !== undefined);

    setShuffledOptions(shuffle(optionsArray));
  }, [qIndex, testQuestion]);

  if (!testQuestion || testQuestion.length === 0) {
    return (
      <div className="text-center text-gray-500 py-6 text-lg">
        <div className="text-4xl flex justify-center items-center py-4">
          <FaUserAlt />
        </div>
        <h6>No Test Question found</h6>
        <p className="text-gray-400">
          Only admission taken student will be visible here
        </p>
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

  if (submitSuccess) {
    const totalQuestions = testQuestion.length;
    let correctCount = 0;
    for (const question of testQuestion) {
      if (answers[question.id] === Number(question.answer)) correctCount++;
    }
    const wrongCount = totalQuestions - correctCount;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);

    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl mt-12 px-6 py-8 text-center relative">
        <div className="text-lg font-semibold text-gray-800">
          {scorePercent >= 50 ? (
            <>
              <img
                src="/assets/congo.png"
                alt="Congratulations"
                className="mx-auto mb-2 w-50 h-45"
              />
              You have scored
            </>
          ) : (
            <div className="text-3xl font-bold text-red-600 mb-6">Oops!</div>
          )}
        </div>

        <div className="text-[3rem] font-bold text-[rgba(18,24,41,0.95)] leading-none mb-2">
          {scorePercent}%
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 text-gray-700 mb-6 font-semibold text-center">
          <div>
            Total Questions
            <div className="text-2xl mt-1">{totalQuestions}</div>
          </div>
          <div>
            Correct Answers
            <div className="text-2xl mt-1 text-green-600">{correctCount}</div>
          </div>
          <div>
            Wrong Answers
            <div className="text-2xl mt-1 text-red-600">{wrongCount}</div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={scorePercent > 50 ? "/assets/winner.png" : "/assets/loser.png"}
            alt={scorePercent > 50 ? "Success badge" : "Fail badge"}
            className="w-40 h-40"
          />
        </div>
      </div>
    );
  }

  const current = testQuestion[qIndex];
  const correctAnswer = Number(current.answer);

  const options = [
    current.option_1,
    current.option_2,
    current.option_3,
    current.option_4,
  ].filter((opt) => opt !== null && opt !== undefined);

  function optionState(optionIndex: number) {
    if (selected === null) return "";
    if (optionIndex === correctAnswer && selected !== correctAnswer) {
      return "border-green-400 bg-green-100 text-green-700";
    }
    if (selected === optionIndex && selected !== correctAnswer) {
      return "border-red-400 bg-red-100 text-red-700";
    }
    if (selected === optionIndex && selected === correctAnswer) {
      return "border-green-400 bg-green-100 text-green-700";
    }
    return "";
  }

  //   function optionState(i: number) {
  //   // Just neutral styling for the selected option or nothing
  //   if (selected === i + 1) {
  //     return "border-blue-400 bg-blue-100 text-blue-700"; // example selected style only
  //   }
  //   return "";
  // }

  function indicator(optionIndex: number) {
    if (selected === null) return null;
    if (selected === optionIndex && selected !== correctAnswer) {
      return (
        <span className="ml-auto flex items-center">
          <span className="text-xl text-semibold text-red-600">✘</span>
        </span>
      );
    }
    if (optionIndex === correctAnswer) {
      return (
        <span className="ml-auto flex items-center">
          <span className="text-lg text-green-600">✔</span>
        </span>
      );
    }
    return null;
  }

  //   function indicator(i: number) {
  //   return null;
  // }

  function nextQuestion() {
    setSelected(null);
    setQIndex((prev) => Math.min(prev + 1, testQuestion.length - 1));
  }

  async function finishTest() {
    if (!testId) return;

    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    const totalQuestions = testQuestion.length;
    let correctCount = 0;

    for (const question of testQuestion) {
      const selectedOption = answers[question.id];
      if (selectedOption === Number(question.answer)) {
        correctCount++;
      }
    }
    const endTime = new Date().toISOString().slice(0, 19).replace("T", " ");
    try {
      await submitTestQuestion({
        test_id: Number(testId),
        total_question: totalQuestions,
        correct_answer: correctCount,
        start_time: startTime,
        end_time: endTime,
      });
      setSubmitSuccess(true);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (error: any) {
      setSubmitError(error.message || "Failed to submit test");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto rounded-2xl shadow-lg border bg-white p-6 mt-15">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-900">
          Question {qIndex + 1}/{testQuestion.length}
        </span>
        <p className="text-xs text-pink-500 font-medium hover:underline">
          Time Left: {formatTime(timeLeft)}
        </p>
      </div>
      <div
        className="text-base font-semibold text-gray-900 mb-5"
        dangerouslySetInnerHTML={{ __html: current.question }}
      />
      <div className="flex flex-col space-y-3">
        {shuffledOptions.map((optionObj, i) => (
          <label
            key={i}
            className={`flex items-center px-4 py-3 border rounded-lg text-base transition-all duration-150 relative cursor-pointer ${
              selected === null
                ? "border-gray-200 bg-white text-gray-900 hover:border-blue-400"
                : optionState(optionObj.originalIndex)
            }`}
          >
            <span className="font-medium mr-2">
              {String.fromCharCode(65 + i)}.
            </span>
            <input
              type="radio"
              name={`question-${current.id}`}
              checked={selected === optionObj.originalIndex}
              disabled={selected !== null}
              onChange={() => setSelected(optionObj.originalIndex)}
              className="hidden"
            />
            <span>{optionObj.text}</span>
            {indicator(optionObj.originalIndex)}
          </label>
        ))}
      </div>
      <div className="flex justify-end mt-6">
        {qIndex < testQuestion.length - 1 ? (
          <button
            type="button"
            className="px-6 py-2 rounded-lg bg-[#121829] text-white font-medium shadow hover:bg-[#121829] transition disabled:bg-gray-300"
            disabled={selected === null}
            onClick={nextQuestion}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="px-6 py-2 rounded-lg bg-green-700 text-white font-medium shadow disabled:opacity-50"
            disabled={selected === null || submitting}
            onClick={finishTest}
          >
            {submitting ? "Submitting..." : "Finish"}
          </button>
        )}
      </div>
      {submitError && (
        <p className="mt-4 text-red-600 text-center font-semibold">
          {submitError}
        </p>
      )}
    </div>
  );
};

export default QuizCard;

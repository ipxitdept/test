"use client";
import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { useTeacherStore } from "@/store/useTeacherStore";
import {
  BsPeopleFill,
  BsCheckCircleFill,
  BsQuestionCircleFill,
  BsPercent,
} from "react-icons/bs";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { FaUserAlt } from "react-icons/fa";
import { SiWikibooks } from "react-icons/si";

ChartJS.register(ArcElement, Tooltip, Legend);

const TestAnalytics = () => {
  const { fetchTestsAnalytics, testAnalytics, tests, loading } =
    useTeacherStore();
  // console.log(testAnalytics);
  const params = useParams();
  const testId = params?.id;
  useEffect(() => {
    if (testId) {
      fetchTestsAnalytics(testId);
    }
  }, [fetchTestsAnalytics, testId]);
    useEffect(() => {
      document.title = `Test-Analytics | Teacher`;
    }, []);

  const cards = [
    {
      label: "Student Attempts",
      value: testAnalytics?.total_student_attempts ?? "-",
      icon: <BsPeopleFill className="text-blue-500 text-4xl" />,
      chartImgSrc: "/assets/canvas.png",
    },
    {
      label: "Total Correct",
      value: testAnalytics?.total_correct ?? "-",
      icon: <BsCheckCircleFill className="text-green-500 text-4xl" />,
      chartImgSrc: "/assets/canvas3.png",
    },
    {
      label: "Total Questions",
      value: testAnalytics?.total_questions ?? "-",
      icon: <BsQuestionCircleFill className="text-yellow-500 text-4xl" />,
      chartImgSrc: "/assets/canvas1.png",
    },
    {
      label: "Average Correct %",
      value:
        testAnalytics?.avg_correct_percentage !== undefined
          ? testAnalytics.avg_correct_percentage + "%"
          : "-",
      icon: <BsPercent className="text-red-500 text-4xl" />,
      chartImgSrc: "/assets/canvas4.png",
    },
  ];

  const pieData = testAnalytics
    ? {
        labels: ["Correct", "Incorrect"],
        datasets: [
          {
            label: "Answers",
            data: [
              Number(testAnalytics.total_correct),
              Number(testAnalytics.total_questions) -
                Number(testAnalytics.total_correct),
            ],
            backgroundColor: ["#5CB338", "#FB4141"], 
            hoverOffset: 30,
          },
        ],
      }
    : null;

  const pieOptions = {
    plugins: {
      legend: { position: "bottom" as const },
    },
  };

  return (
    <div className="flex flex-col items-center bg-gray-50 min-h-screen p-6">
      <div className="bg-white pb-5 w-full px-6 sm:px-10 max-w-7xl mx-auto rounded-md shadow-md">
        <div className="py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold tracking-normal">Test Analytics</h2>
          <p className="text-gray-500 mt-1">A log of all tests</p>
        </div>
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <img
              src="/assets/redSpin.svg"
              alt="Loading..."
              className="h-12 w-12"
            />
          </div>
        ) : !testAnalytics || Object.keys(testAnalytics).length === 0 ? (
          <div className="text-center text-gray-500 py-6 text-lg">
            <div className="text-4xl flex justify-center items-center py-4">
              <SiWikibooks />
            </div>
            <h6>No Test Data found</h6>
            <p className="text-gray-400">
              Only attended test analytics will be visible here.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-6 justify-center max-w-7xl mt-5 w-full">
              {cards.map((card, idx) => (
                <div
                  key={idx}
                  className={`flex bg-gray-50 flex-col rounded-lg shadow-xl min-w-[220px]`}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4 gap-3">
                      {card.icon}
                      <span className="text-md font-semibold text-gray-700">
                        {card.label}
                      </span>
                    </div>
                    <div className="text-3xl flex justify-end items-end font-bold text-gray-900">
                      {card.value}
                    </div>
                  </div>

                  {/* Bottom chart image */}
                  <div>
                    <div className="w-full">
                      <img
                        src={card.chartImgSrc}
                        alt="chart"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pie Chart Section */}
            <div className="max-w-md mx-auto bg-white rounded  p-6 mt-10">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Test Result Breakdown
              </h3>
              {pieData && <Pie data={pieData} options={pieOptions} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TestAnalytics;

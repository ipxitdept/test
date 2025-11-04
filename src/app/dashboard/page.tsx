"use client";
import { motion } from "framer-motion";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  ArcElement,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import Head from "next/head";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useEffect } from "react";
import { BsTextParagraph } from "react-icons/bs";
import Image from "next/image";
import { FaRegUser } from "react-icons/fa";
import { LuLayoutDashboard, LuUsers } from "react-icons/lu";
import { useAuthStore } from "@/store/useAuthStore";

ChartJS.register(
  CategoryScale,
  ArcElement,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "top" as const },
    title: {
      display: true,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1,
      },
    },
  },
};
const pieOptions = {
  responsive: true,
  plugins: {
    legend: { position: "top" as const },
    title: {
      display: true,
    },
  },
};

export default function UserAnalyticsAreaChart() {
  const { analytics, fetchStaffDashboard, loading } = useEnquiryStore();
  const { user } = useAuthStore();
  const userName = user?.name || "User";

  useEffect(() => {
    fetchStaffDashboard();
  }, [fetchStaffDashboard]);

  useEffect(() => {
    document.title = `Dashboard - Staff`;
  }, []);
  // console.log(analytics);

  if (loading)
    return (
      <div className="flex justify-center items-center py-50">
        <img src="/assets/redSpin.svg" alt="Loading..." className="h-25 w-25" />
      </div>
    );

  if (!analytics?.leadership || analytics.leadership.length === 0)
    return (
      <div className="flex justify-center items-center py-20 min-h-[300px] text-gray-500 text-2xl font-semibold">
        <LuLayoutDashboard className="text-6xl" /> &nbsp; No data available at
        the moment.
      </div>
    );

  const starEmployee = analytics.leadership.reduce(
    (maxUser: any, user: any) =>
      !maxUser || user.total_admission > maxUser.total_admission
        ? user
        : maxUser,
    null as null | { name: string; total_admission: number }
  );
  // console.log(starEmployee)

  const labels = analytics.leadership.map((user: any) => user.name);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Total Enquiry",
        data: analytics.leadership.map((user: any) => user.total_enquiry),
        borderColor: "#5554b8",
        backgroundColor: "rgba(53, 162, 235, 0.3)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Total Admission",
        data: analytics.leadership.map((user: any) => user.total_admission),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.3)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pieData = {
    labels: ["Total Enquiry", "Total Admission"],
    datasets: [
      {
        label: "Counts",
        data: [analytics?.total_enquiry, analytics.total_admission],
        backgroundColor: ["#fb9f0c", "#08d3c7"],
        borderColor: ["#ffffff", "#ffffff"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>Dashboard - Analytics</title>
      </Head>
      <div className="min-h-screen bg-[#f2f3f5] shadow-2xl p-6 font-sans rounded-2xl">
        <div className="mb-8">
          <h1 className="text-4xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
            <BsTextParagraph /> Dashboard
          </h1>
          <p className="text-gray-600 px-5 mt-2 text-sm">
            Get a quick overview of today's activities.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 p-4 sm:p-4 mt-10">
          <div className="flex flex-col md:flex-row md:items-center relative z-10 px-4 gap-6">
            <div className="flex flex-col items-center text-center max-w-xl w-full md:w-1/2 mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                "CONGRATULATION !"
              </h2>
              <p className="text-gray-700 text-sm sm:text-base mb-4">
                Star Employee Of The Month
              </p>

              <div className="mb-4">
                <div
                  className="bg-[#E62727] px-5 py-2 rounded-md shadow text-white text-lg font-bold tracking-widest flex items-center justify-center"
                  style={{
                    clipPath:
                      "polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%)",
                  }}
                >
                  {starEmployee ? starEmployee.name.toUpperCase() : "N/A"}
                </div>
              </div>
              <div className="flex gap-2 flex-col">
                <span className="flex justify-center items-center gap-1 px-4 text-white bg-[#00809D] py-2 rounded-full">
                  <FaRegUser className="text-2xl" />
                  Total Admission: {starEmployee.total_admission}
                </span>
                <span className="flex justify-center items-center gap-1 px-4 text-white bg-[#FF7601] py-2 rounded-full">
                  <LuUsers className="text-2xl" />
                  Total Enquiry: {starEmployee.total_enquiry}
                </span>
              </div>

              <p className="text-gray-700 text-xs py-4 sm:text-sm max-w-md">
                Congratulations on your achievement as star employee of the
                month, we hope this award will become a new spirit to provide
                even better performance for our company.
              </p>
            </div>

            <div className="relative w-full md:w-1/2 h-70 md:h-60 lg:h-80 rounded-2xl overflow-hidden">
              <motion.div
                animate={{ rotate: [4, -4, 4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-full rounded-xl"
              >
                <Image
                  src={"/assets/redbadge.png"}
                  alt=""
                  fill
                  style={{ objectFit: "contain", objectPosition: "center" }}
                  priority
                  className="rounded-xl"
                />
              </motion.div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-8 mt-8 max-w-8xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-md w-full sm:w-[48%] mt-4 max-w-full mx-auto">
            <h2 className="text-xl font-semibold text-[#000000] mb-4 text-center">
              Enquiry vs Admission
            </h2>
            <div className="h-[200px] sm:h-[350px] w-full">
              <Line
                data={chartData}
                options={{ ...options, maintainAspectRatio: false }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md w-full sm:w-[48%] mt-4 max-w-full mx-auto">
            <h2 className="text-xl font-semibold text-[#000000] mb-4 text-center">
              {userName}'s Enquiry vs Admission
            </h2>
            <div className="h-[200px] sm:h-[350px] w-full flex justify-center items-center">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

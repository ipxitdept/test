"use client";
import React, { useEffect } from "react";
import { FiChevronRight, FiInfo, FiUserPlus } from "react-icons/fi";
import { useAdminStore } from "@/store/useAdminStore";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { LuUsers } from "react-icons/lu";
import { ImCancelCircle } from "react-icons/im";
import { LuGraduationCap } from "react-icons/lu";
import { FaRupeeSign } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { motion } from "motion/react";
import Link from "next/link";

export default function DashboardSummary() {
  const { analytics, fetchAdminDashboard, loading, error } = useAdminStore();

  useEffect(() => {
    document.title = `Dashboard | Admin`;
  }, []);

  useEffect(() => {
    fetchAdminDashboard();
  }, [fetchAdminDashboard]);

  if (loading)
    return (
      <div className="p-6">
        <div className="flex justify-center items-center py-10">
          <img
            src="/assets/redSpin.svg"
            alt="Loading..."
            className="h-12 w-12"
          />
        </div>
      </div>
    );
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!analytics) return null;

  const summaryCards = [
    {
      label: "Total Enquiry",
      src: "/assets/grade.png",
      value: analytics.total_enquiey,
      color: "#5138c9",
      icon: <LuUsers />,
      link: "/admin/student/enquiries",
    },
    {
      label: "Active Enquiry",
      src: "/assets/redgrade.png",
      value: analytics.active_enquiry,
      color: "#36011d",
      icon: <FiUserPlus />,
      link: "/admin/student/enquiries",
    },
    {
      label: "Total Admission",
      src: "/assets/tealgrade.png",
      value: analytics.total_admission,
      color: "#014a44",
      icon: <FaRegCircleCheck />,
      link: "/admin/student/admission",
    },
    {
      label: "Converted Admission",
      src: "/assets/yellowgrade.png",
      value: analytics.convert_admission,
      color: "#db5f00",
      icon: <LuGraduationCap />,
      link: "/admin/student/admission",
    },
    {
      label: "Cancelled Enquiry",
      src: "/assets/redsgrade.png",
      value: analytics.cancel_enquiry,
      color: "#e8151f",
      icon: <ImCancelCircle />,
      link: "/admin/student/enquiries",
    },
    {
      label: "Total Hold",
      value: analytics.total_hold,
      src: "/assets/bluegrade.png",
      color: "#10b6b4",
      icon: <FiUserPlus />,
      link: "/admin/student/enquiries",
    },
    {
      label: "Today's Cash Flow",
      src: "/assets/greengrade.png",
      value: `₹${analytics.today_cash_flow}`,
      color: "#389951",
      icon: <FaRupeeSign />,
      link: "/admin/cash-flow",
    },
    {
      label: "Monthly Cash Flow",
      src: "/assets/tealgrade.png",
      value: `₹${analytics.month_cash_flow}`,
      color: " #389951",
      icon: <FaRupeeSign />,
      link: "/admin/cash-flow",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 px-2">
      {summaryCards.map((card, idx) => (
        <motion.div
          whileHover={{
            scale: 0.9,
            transition: { duration: 0.3, ease: "easeInOut" },
          }}
          key={idx}
          className="rounded-2xl shadow-md cursor-pointer relative overflow-hidden h-56 sm:h-64 lg:h-72 flex items-center"
          style={{
            backgroundImage: `url(${card.src})`,
            backgroundSize: "cover",
            backgroundPosition: "bottom left",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="flex flex-col justify-start mt-10 sm:mt-20 items-end w-full h-full pr-4 sm:pr-8 relative z-10 gap-1 sm:gap-2">
            <div className="text-right">
              <div className="text-2xl sm:text-3xl font-bold text-black">
                {card.value}
              </div>
              <div className="mt-1 text-sm sm:text-base font-medium text-black">
                {card.label}
              </div>
            </div>
            <div
              className="opacity-40 text-6xl pointer-events-none select-none"
              style={{ color: card.color }}
            >
              {card.icon}
            </div>
            <motion.div
              whileTap={{
                scale: 1.3,
                transition: { duration: 0.3, ease: "easeInOut" },
              }}
            >
              <Link
                href={card.link}
                passHref
                className="flex items-center justify-center w-full text-black/80 text-sm sm:text-md rounded-b-xl"
              >
                More info <BsArrowRightCircleFill className="ml-1 text-xl" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

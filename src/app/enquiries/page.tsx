"use client";
import Active from "@/components/Active";
import Cancelled from "@/components/Cancelled";
import Converted from "@/components/Converted";
import Enquiry from "@/components/Enquiry";
import { CiEdit } from "react-icons/ci";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { PiStudentDuotone } from "react-icons/pi";
import { FcCancel } from "react-icons/fc";
import React, { useEffect, useState } from "react";
import { FaClock, FaUserCog } from "react-icons/fa";
import { MdMenuBook } from "react-icons/md";
import { RiSteering2Fill } from "react-icons/ri";

const Tabs = () => {
  const tab = ["New Enquiry", "Active", "Converted", "Cancelled"];
  // const [activeTab, setActiveTab] = useState<any>(0);
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    document.title = `Enquiries`;
  }, []);

  const tabStatusMap = {
    0: 0,
    1: 2,
    2: 5,
    3: 3,
  };
  const icons = [
    { component: <CiEdit size={25} />, alt: "newEnquiry", name: "New Enquiry" },
    {
      component: <PiStudentDuotone size={25} />,
      alt: "Student",
      name: "Active",
    },
    {
      component: <FaIndianRupeeSign size={25} />,
      alt: "Book",
      name: "Converted",
    },
    { component: <FcCancel size={25} />, alt: "Settings", name: "Cancelled" },
  ];
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="w-full flex justify-center items-center">
          <div
            className="
      bg-white rounded-full shadow-lg flex flex-nowrap 
      px-2 sm:px-4 md:px-8 py-2 sm:py-3 gap-4 sm:gap-6 md:gap-10  lg:gap-12
      overflow-x-auto scrollbar-hide
      min-w-0 max-w-full
    "
            style={{ minWidth: 0 }}
          >
            {icons.map((icon, item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                aria-label={icon.alt}
                className={`
          relative flex items-center justify-center transition-all duration-300
          px-4 md:px-6 py-2 text-base md:text-xl rounded-full whitespace-nowrap
          ${
            activeTab === item
              ? icon.name === "New Enquiry"
                ? "text-white bg-[#0D1164]"
                : icon.name === "Active"
                ? "text-white bg-[#3396d3] "
                : icon.name === "Converted"
                ? "bg-[#067e52] text-white "
                : "bg-[#E43636] text-white "
              : "text-gray-700 "
          }`}
                style={activeTab === item ? { zIndex: 1 } : {}}
              >
                {icon.component}
                <span className="mx-1 md:mx-2">{icon.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-white shadow rounded-lg p-6 w-full md:max-w-7xl ">
          {activeTab === 0 && <Enquiry setActiveTab={setActiveTab} />}
          {activeTab === 1 && <Active setActiveTab={setActiveTab} />}
          {activeTab === 2 && <Converted setActiveTab={setActiveTab} />}
          {/* {activeTab === 3 && <Cancelled setActiveTab={setActiveTab}/>} */}
          {activeTab === 3 && (
            <Cancelled
              enquiryStatus={tabStatusMap[activeTab]}
              page={page}
              perPage={perPage}
              setPage={setPage}
              setPerPage={setPerPage}
              setActiveTab={setActiveTab}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Tabs;

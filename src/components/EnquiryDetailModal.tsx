import { EnquiryDetails, EnquiryPayload } from "@/store/useEnquiryStore";
import React, { useState } from "react";
import { FaPhoneAlt, FaUserAlt } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { MdAlternateEmail, MdOutlineCalendarToday } from "react-icons/md";
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { SiWikibooks } from "react-icons/si";

const EnquiryDetailModal = ({
  isOpen,
  onClose,
  data
}: {
  isOpen: boolean;
  onClose: () => void;
  data: any
}) => {
  if (!isOpen) return null;
  // console.log(data)

  return (
    <div className="fixed inset-0 z-50 bg-black/10 backdrop-blur flex items-center justify-center px-4">
      <div className="relative bg-white rounded-2xl p-8 shadow-xl max-w-2xl w-full">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute cursor-pointer right-5 top-5 text-xl text-gray-700 hover:text-black"
        >
          &#10005;
        </button>

        {/* Header */}
        <div className="flex items-center mb-1">
          <FiMessageCircle className="text-blue-600 text-2xl mr-2" />
          <h2 className="text-xl font-semibold">
            Enquiry Details - {data.name}
          </h2>
        </div>
        <p className="text-gray-500 text-sm ml-8 mb-4">Enroll No: {data.enrollment_no}</p>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 text-gray-700">
          {/* Left Side */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FaUserAlt className="text-gray-700" />
              <span className="font-semibold">Student Name:</span> {data.name}
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-gray-700" />
              <span className="font-semibold">Mobile No:</span> {data.phone}
            </div>
            {/* <div className="flex items-center gap-2">
              <MdAlternateEmail className="text-gray-700" />
              <span className="font-semibold">Email:</span> {data.email}
            </div> */}
            <div className="flex items-center gap-2">
              <SiWikibooks className="text-gray-700" />
              <span className="font-semibold">Course:</span> {data.course_name}
            </div>
            <div className="flex items-center gap-2">
              <RiMoneyRupeeCircleLine className="text-gray-700" />
              <span className="font-semibold">Offer Fees:</span> {data.total_fees}
            </div>
          </div>
          {/* Right Side */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FaUserAlt className="text-gray-700" />
              <span className="font-semibold">Source:</span> {data.source_name}
            </div>
            <div className="flex items-center gap-2">
              <FaUserAlt className="text-gray-700" />
              <span className="font-semibold">Enquiry Person:</span> {data.staff_name}
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineCalendarToday className="text-gray-700" />
              <span className="font-semibold">Enquiry Date:</span> {data.created_at}
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineCalendarToday className="text-gray-700" />
              <span className="font-semibold">Next Follow-up:</span> {data.followup_date}
            </div>
          </div>
        </div>

        {/* Remarks */}
        <div>
          <div className="font-semibold mb-1 text-gray-700">Remarks:</div>
          <div className="bg-gray-100 rounded p-3 text-gray-800">{data.remarks}</div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryDetailModal;

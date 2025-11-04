import {
  FiMapPin,
  FiPhone,
  FiCalendar,
  FiUser,
  FiBookOpen,
  FiClock,
  FiX,
} from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import React from "react";

interface CreateStudentsDetailProps {
  isOpen: boolean;
  onClose: () => void;
  studentData?: any | null;
  hideEnquiryBy?: boolean;
}

export default function StaffStudentDetail({
  isOpen,
  onClose,
  studentData,
  hideEnquiryBy
}: CreateStudentsDetailProps) {
  if (!isOpen) return null;
  // console.log(studentData);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
      <div className="relative bg-white rounded-xl shadow-lg p-8 w-full max-w-5xl min-w-[350px] max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-gray-900 transition"
        >
          <FiX />
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col items-center w-full md:w-52 flex-shrink-0">
            <div
              className="rounded-lg bg-[#EEF0F6] border-2 border-blue-200 flex items-center justify-center mb-2 overflow-hidden"
              style={{ width: 150, height: 180 }}
            >
              {studentData?.photo ? (
                <img
                  src={studentData.photo}
                  alt={studentData?.name || "Student photo"}
                  className="object-cover object-center w-full h-full"
                />
              ) : (
                <FiUser size={60} className="text-gray-400" />
              )}
            </div>

            <h2 className="font-bold text-lg mt-2 text-center">
              {studentData?.name || "N/A"}
            </h2>
            <div className="flex items-center mt-1 justify-center text-gray-500 text-sm">
              <FiMapPin className="mr-1" />
              {studentData?.branch_name || "N/A"}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 flex-1">
            <div className="text-sm text-gray-500 col-span-1 md:col-span-2 font-medium mb-2">
              <span className="flex items-center text-black font-bold text-lg">
                <FiBookOpen className="mr-2" /> Student Details
              </span>
              {/* <div className="text-xs font-normal">
                Enrollment No:{" "}
                <span className="text-gray-800 font-medium">
                  {studentData?.enrollmentNo || "N/A"}
                </span>
              </div> */}
            </div>

            {/* Mobile */}
            <div>
              <div className="flex items-center gap-2">
                <FiPhone />
                <span className="font-bold text-gray-900 mr-1">Mobile:</span>
                <a
                  href={`tel:${studentData?.mobile}`}
                  className="text-blue-600 truncate"
                >
                  {studentData?.phone || "N/A"}
                </a>
              </div>
            </div>
            {/* Guardian's Mobile */}
            <div>
              <div className="flex items-center gap-2">
                <FiPhone />
                <span className="font-bold text-gray-900 mr-1">
                  Guardian's Mobile:
                </span>
                <a
                  href={`tel:${studentData?.guardianMobile}`}
                  className="text-blue-600 truncate"
                >
                  {studentData?.father_phone || "N/A"}
                </a>
              </div>
            </div>
            {/* Father's Name */}
            <div>
              <div className="flex items-center gap-2">
                <FiUser />
                <span className="font-bold text-gray-900 mr-1">
                  Father's Name:
                </span>
                <p className="truncate">{studentData?.father_name || "N/A"}</p>
              </div>
            </div>
            {/* Mother's Name */}
            <div>
              <div className="flex items-center gap-2">
                <FiUser />
                <span className="font-bold text-gray-900 mr-1">
                  Mother's Name:
                </span>
                <p className="truncate">{studentData?.mother_name || "N/A"}</p>
              </div>
            </div>
            {/* Course */}
            {/* <div>
              <div className="flex items-center gap-2">
                <FiBookOpen />
                <span className="font-bold text-gray-900 mr-1">Course:</span>
                <p className="truncate">{studentData?.course || "N/A"}</p>
              </div>
            </div> */}
            {/* Batch Timing */}
            <div>
              <div className="flex items-center gap-2">
                <FiClock />
                <span className="font-bold text-gray-900 mr-1">
                  Batch Timing:
                </span>
                <p className="truncate">{studentData?.batch_name || "N/A"}</p>
              </div>
            </div>
            {/* Admission Date */}
            <div>
              <div className="flex items-center gap-2">
                <FiCalendar />
                <span className="font-bold text-gray-900 mr-1">Admission:</span>
                <p className="truncate">{studentData?.updated_at || "N/A"}</p>
              </div>
            </div>
            {/* Enquiry By */}
            {!hideEnquiryBy && (
              <div>
                <div className="flex items-center gap-2">
                  <FiUser />
                  <span className="font-bold text-gray-900 mr-1">
                    Enquiry By:
                  </span>
                  <p className="truncate">{studentData?.staff_name || "N/A"}</p>
                </div>
              </div>
            )}
            {/* Admission By */}
            <div>
              <div className="flex items-center gap-2">
                <FiUser />
                <span className="font-bold text-gray-900 mr-1">
                  Admission By:
                </span>
                <p className="truncate">
                  {studentData?.admitted_staff_name || "N/A"}
                </p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <FiUser />
                <span className="font-bold text-gray-900 mr-1">
                  Installment Date:
                </span>
                <p className="truncate">
                  {studentData?.installment_date
                    ? studentData.installment_date.split(" ")[0]
                    : "No installment"}
                </p>
              </div>
            </div>

            {/* Total Fees */}
            <div>
              <div className="flex items-center gap-2">
                <FaRupeeSign />
                <span className="font-bold text-gray-900 mr-1">
                  Total Fees:
                </span>
                <p>
                  {studentData?.total_fees
                    ? `Rs ${studentData.total_fees}`
                    : "N/A"}
                </p>
              </div>
            </div>
            {/* Paid Fees */}
            <div>
              <div className="flex items-center gap-2">
                <FaRupeeSign />
                <span className="font-bold text-gray-900 mr-1">Paid Fees:</span>
                <p>
                  {studentData?.paid_fees
                    ? `Rs ${studentData.paid_fees}`
                    : "N/A"}
                </p>
              </div>
            </div>
            {/* Due Fees */}
            <div>
              <div className="flex items-center gap-2">
                <FaRupeeSign />
                <span className="font-bold text-red-600 mr-1">Due Fees:</span>
                <p className="text-red-600 font-bold">
                  {studentData &&
                  studentData.total_fees != null &&
                  studentData.paid_fees != null
                    ? `Rs ${
                        Number(studentData.total_fees) -
                        Number(studentData.paid_fees)
                      }`
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { FaUser, FaPhone, FaBookOpen, FaDollarSign, FaUsers } from "react-icons/fa";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { MdOutlinePerson, MdClose } from "react-icons/md";
import { BsCurrencyRupee } from "react-icons/bs";
import { PiNotepad } from "react-icons/pi";
import { BsCalendar2Date, BsCalendar2Check } from "react-icons/bs";

interface AdmissionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentData: any | null;
}

export function AdminAdmissionDetail({ isOpen, onClose, studentData }: AdmissionDetailModalProps) {
  if (!isOpen || !studentData) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/10 flex items-center justify-center backdrop-blur px-2">
      <div className="relative w-full max-w-2xl mx-auto bg-white rounded-xl shadow-xl p-8 max-h-[90vh] overflow-y-auto">
        {/* Header Row */}
        <div className="flex items-center mb-1">
          <HiOutlineInformationCircle className="text-2xl text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold flex-1">Enquiry Details - {studentData.name}</h2>
          <button
            className="absolute right-6 top-8 text-2xl text-gray-400 hover:text-black"
            onClick={onClose}
            aria-label="Close"
          >
            <MdClose />
          </button>
        </div>
        <div className="text-xs text-gray-500 mb-6 pl-8">
          Student ID: <span className="font-semibold text-slate-600">{studentData.enrollment_no || studentData.enrollment_no}</span>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm mb-5">
          <div className="flex items-center">
            <FaUser className="mr-2 text-blue-400" />
            <span className="font-semibold">Student Name:</span>
            <span className="ml-2">{studentData.name}</span>
          </div>
          <div className="flex items-center">
            <FaUsers className="mr-2 text-black" />
            <span className="font-semibold">Father Name:</span>
            <span className="ml-2">{studentData.father_name}</span>
          </div>
          <div className="flex items-center">
            <FaPhone className="mr-2 text-red-400" />
            <span className="font-semibold">Mother Name:</span>
            <span className="ml-2">{studentData.mother_name}</span>
          </div>
          <div className="flex items-center">
            <MdOutlinePerson className="mr-2 text-black" />
            <span className="font-semibold">Father Phone:</span>
            <span className="ml-2">{studentData.father_phone}</span>
          </div>
          <div className="flex items-center">
            <BsCurrencyRupee className="mr-2 text-green-400" />
            <span className="font-semibold">Paid Fees:</span>
            <span className="ml-2">{studentData.paid_fees}</span>
          </div>
          <div className="flex items-center">
            <BsCurrencyRupee className="mr-2 text-green-400" />
            <span className="font-semibold">Total Fees:</span>
            <span className="ml-2">{studentData.total_fees}</span>
          </div>
          <div className="flex items-center">
            <FaBookOpen className="mr-2 text-violet-400" />
            <span className="font-semibold">Course:</span>
            <span className="ml-2">{studentData.course_name}</span>
          </div>
          <div className="flex items-center">
            <BsCalendar2Check className="mr-2 text-green-900" />
            <span className="font-semibold">Follow up Date:</span>
            <span className="ml-2">{studentData.followup_date}</span>
          </div>
        </div>

        {/* Remarks */}
        <div>
          <div className="font-semibold mb-1">Remarks:</div>
          <div className="bg-gray-100 rounded px-4 py-2 text-gray-700">
            {studentData.remarks || "No remarks."}
          </div>
        </div>
      </div>
    </div>
  );
}


    


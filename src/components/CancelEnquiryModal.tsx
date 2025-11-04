import React, { useState } from "react";

const CancelEnquiryModal = ({
  isOpen,
  onClose,
  onConfirmCancel,
  student_id,
  reason,
  studentName,
  setReason,
  loading,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirmCancel: () => void;
  student_id: string;
  reason?: string;
  studentName: any | null;
  setReason?: (val: string) => void;
  loading?: boolean;
}) => {
  if (!isOpen) return null;
  // const [reason, setReason] = useState("");
  // console.log(studentName)

  return (
    <div className="fixed inset-0 bg-black/10  backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-6 shadow-lg">
        {/* Close Button */}
        <button
          className="absolute right-4 top-4 text-2xl text-gray-700 hover:text-black cursor-pointer"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        {/* Title */}
        <h2 className="text-xl font-semibold mb-5">
          Cancel Enquiry{" "}-
          <span className="text-gray-600">{studentName}</span>
        </h2>
        {/* Content */}
        <div className="space-y-5">
          {/* Next Follow-up Date */}
          <div>
            <label className="block font-medium mb-2 text-gray-800">
              Reason for Cancellation
            </label>
            <div className="rounded-xl border-2 border-black px-3 py-2 flex items-center focus-within:ring-2">
              <textarea
                onChange={(e) => setReason?.(e.target.value)}
                value={reason}
                className="bg-transparent border-none outline-none w-full text-lg font-medium"
              />
            </div>
          </div>

          {/* Previous Follow-up Dates */}
          {/* <div>
            <label className="block font-medium mb-2 text-gray-800">
              Previous Follow-up Dates
            </label>
            <div className="bg-gray-100 rounded-lg px-4 py-3">
              {previousDates.length ? (
                <ul className="text-gray-700 text-base list-disc ml-5">
                  {previousDates.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              ) : (
                <span className="text-gray-500">• No history</span>
              )}
            </div>
          </div> */}

          {/* Footer Buttons */}
          <div className="flex justify-end gap-4 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirmCancel}
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer flex items-center justify-center"
              disabled={loading}
            >
              {loading ? <>Submitting...</> : "Confirm Cancellation"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelEnquiryModal;

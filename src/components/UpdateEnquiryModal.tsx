import { useEnquiryStore } from "@/store/useEnquiryStore";
import React, { useEffect, useState } from "react";

const UpdateEnquiryModal = ({
  isOpen,
  onClose,
  student_id,
  onUpdate,
  studentName,
  followup_date,
  setNextDate,
  previousDates = [],
}: {
  isOpen: boolean;
  onClose: () => void;
  student_id: string;
  studentName: any | null;
  followup_date: string;
  setNextDate: (d: string) => void;
  previousDates?: string[];
  onUpdate:(student_id: string, date: string) => Promise<void>
}) => {
  if (!isOpen) return null;
  const { updateFollowUp } = useEnquiryStore();

  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(followup_date);

  useEffect(() => {
  setDate(followup_date);
}, [followup_date]);

const handleUpdate = async () => {
  try {
    setLoading(true);
    await onUpdate(student_id, date); // call parent handler
  } catch (err) {
    console.error("Update failed:", err);
    alert("Failed to update follow-up date");
  } finally {
    setLoading(false);
  }
};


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
          Update Enquiry -<span className="text-gray-600">{studentName}</span>
        </h2>
        {/* Content */}
        <div className="space-y-5">
          {/* Next Follow-up Date */}
          <div>
            <label className="block font-medium mb-2 text-gray-800">
              Next Follow-up Date
            </label>
            <div className="rounded-xl border-2 border-black px-3 py-2 flex items-center focus-within:ring-2">
              <input
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setNextDate(e.target.value);
                }}
                className="bg-transparent border-none outline-none w-full text-lg font-medium"
              />
            </div>
          </div>

          {/* Previous Follow-up Dates */}
          <div>
            <label className="block font-medium mb-2 text-gray-800">
              Previous Follow-up Dates
            </label>
            <div className="bg-gray-100 rounded-lg px-4 py-3">
              {previousDates.length ? (
                <ul className="text-gray-700 text-base list-disc ml-5">
                  {previousDates.map((d, i) => (
                    <li key={i}>{new Date(d).toLocaleDateString()}</li>
                  ))}
                </ul>
              ) : (
                <span className="text-gray-500">{followup_date}</span>
              )}
            </div>
          </div>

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
              onClick={handleUpdate}
              disabled={loading}
              className={`bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer ${
                loading ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEnquiryModal;

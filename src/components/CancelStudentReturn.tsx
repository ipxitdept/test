import React, { useEffect, useState } from "react";

const CancelStudentReturn = ({
  isOpen,
  onClose,
  studentId,
  initialStatus,
  onSubmit,
  studentName
}: {
  isOpen: boolean;
  onClose: () => void;
  studentId: number;
  initialStatus?: number; 
  studentName: any;
  onSubmit: (data: { student_id: number; status: number }) => void;
}) => {
const [status, setStatus] = useState<number>(initialStatus ?? 0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof initialStatus === "number") {
      setStatus(initialStatus);
    } else {
      setStatus(1);
    }
  }, [initialStatus, isOpen]);
  if (!isOpen) return null;

const handleSubmit = async () => {
  try {
    setSubmitting(true);
    const payload = { student_id: Number(studentId), status: Number(status) };
    // console.log("StudentOnHold: submitting payload ->", payload);
    await onSubmit(payload);
    // console.log("StudentOnHold: onSubmit resolved");
    onClose();
  } catch (err) {
    // console.error("StudentOnHold: Failed to update status", err);
  } finally {
    setSubmitting(false);
  }
};


  return (
    <div className="fixed inset-0 bg-black/10  backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-6 shadow-lg">
             <button
          className="absolute right-4 top-4 text-2xl text-gray-700 hover:text-black cursor-pointer"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
       <h2 className="text-2xl font-semibold mb-10">
          Hold Student - <span className="text-gray-600">{studentName}</span>
        </h2>
        
       <div className="mb-5">
          <label className="block font-medium mb-2 text-gray-800">Status</label>
          <select
            className="rounded-xl border-2 border-black px-3 py-2 w-full"
            value={status}
            onChange={(e) => setStatus(Number(e.target.value))}
          >
            <option value={1}>Active</option>
            {/* <option value={4}>On Hold</option> */}
          </select>
        </div>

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
            onClick={handleSubmit}
            className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer flex items-center justify-center"
          >
            {submitting ? "Updating..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelStudentReturn;

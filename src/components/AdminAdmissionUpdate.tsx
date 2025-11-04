"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";

interface CreateAdmissionDetailProps {
  isOpen: boolean;
  onClose: () => void;
  admissionData?: any | null;
}

export default function AdminAdmissionUpdate({
  isOpen,
  onClose,
  admissionData,
}: CreateAdmissionDetailProps) {
  const { UpdateAdmission, fetchAdmission } = useAdminStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Set up state for each property
  const [studentId, setStudentId] = useState<number | "">("");
  const [name, setName] = useState<string>("");
  const [fatherName, setFatherName] = useState<string>("");
  const [motherName, setMotherName] = useState<string>("");
  const [fatherPhone, setFatherPhone] = useState<number | "">("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<number | "">("");
  const [status, setStatus] = useState<number | "">("");

  useEffect(() => {
    if (isOpen && admissionData) {
      setStudentId(admissionData.student_id ?? "");
      setName(admissionData.name ?? "");
      setFatherName(admissionData.father_name ?? "");
      setMotherName(admissionData.mother_name ?? "");
      setFatherPhone(admissionData.father_phone ?? "");
      setEmail(admissionData.email ?? "");
      setPhone(admissionData.phone ?? "");
      setStatus(admissionData.status ?? "");
      setSubmitError(null);
    } else if (isOpen) {
      setStudentId("");
      setName("");
      setFatherName("");
      setMotherName("");
      setFatherPhone("");
      setEmail("");
      setPhone("");
      setStatus("");
      setSubmitError(null);
    }
  }, [isOpen, admissionData]);


  useEffect(() => {
    if (isOpen) {
        if (admissionData?.id != null) {
    setStudentId(Number(admissionData.id));
  } else {
    setStudentId('');
  }
//   UpdateAdmission()
    }
  }, [isOpen, admissionData,UpdateAdmission]);



  if (!isOpen) return null;

 const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Basic validation
    if (
      name === "" ||
      fatherName === "" ||
      motherName === "" ||
      fatherPhone === "" ||
      email === "" ||
      phone === "" ||
      status === ""
    ) {
      setSubmitError("All fields are required.");
      return;
    }

    setSubmitLoading(true);
    try {
      const payload = {
        student_id: studentId,
        name,
        father_name: fatherName,
        mother_name: motherName,
        father_phone: fatherPhone,
        email,
        phone,
        status,
      };
      await UpdateAdmission(payload);
      onClose();
      fetchAdmission();
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message || err?.message || "Failed to update admission"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

return (
  isOpen && (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-8 shadow-lg max-h-[90vh] overflow-y-auto">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold">Edit Admission Detail</h2>
        <p className="text-gray-400 mb-7">Manage Student Admission Details.</p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Student ID - Full Row */}
          <div>
            {/* <label className="block text-gray-700 font-medium mb-2">
              Student ID
            </label> */}
            <input
              type="number"
              hidden
              value={studentId}
              readOnly
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none bg-gray-100 cursor-not-allowed"
            />
          </div>
          {/* Two columns per row for subsequent fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Father's Name
              </label>
              <input
                type="text"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Mother's Name
              </label>
              <input
                type="text"
                value={motherName}
                onChange={(e) => setMotherName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Father's Phone
              </label>
              <input
                type="number"
                value={fatherPhone}
                onChange={(e) => setFatherPhone(Number(e.target.value))}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Phone
              </label>
              <input
                type="number"
                value={phone}
                onChange={(e) => setPhone(Number(e.target.value))}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Status
            </label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
              required
            >
              <option value="">Select status...</option>
              <option value={2}>Active</option>
              <option value={3}>Converted</option>
              <option value={4}>Cancelled</option>
              {/* Add other statuses as needed */}
            </select>
          </div>
          <div className="flex w-full justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
              disabled={submitLoading}
            >
              {submitLoading ? "Saving..." : admissionData ? "Update" : "Create"}
            </button>
          </div>
          {submitError && (
            <div className="text-red-600 text-sm mt-2">{submitError}</div>
          )}
        </form>
      </div>
    </div>
  )
);


}

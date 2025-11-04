"use client";
import { useAdminStore } from "@/store/useAdminStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { TestDetail, useTeacherStore } from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { toast } from "react-toastify";

interface CreateAdminCourseDetailProps {
  isOpen: boolean;
  onClose: () => void;
  courseData?: any | null;
}

export default function AdminCreateCourse({
  isOpen,
  onClose,
  courseData,
}: CreateAdminCourseDetailProps) {
  const { error, addUser, fetchUser, addCourses, fetchCourses, UpdateCourse } =
    useAdminStore();
  const { role, fetchRoleForUser, branches, fetchBranches } = useAdminStore();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [title, setTitle] = useState(courseData?.title || "");
  const [courseFee, setCourseFee] = useState(courseData?.course_fee || "");
  const [offerFee, setOfferFee] = useState(courseData?.offer_fee || "");
  const [duration, setDuration] = useState(courseData?.duration || "");
  const [point, setPoint] = useState(courseData?.point || "");
  const [status, setStatus] = useState<number | "">(courseData?.status ?? 1);

  useEffect(() => {
    if (isOpen) {
      if (courseData) {
        // Editing existing course; fill data
        setTitle(courseData.title || "");
        setCourseFee(courseData.course_fee || "");
        setOfferFee(courseData.offer_fee || "");
        setDuration(courseData.duration || "");
        setPoint(courseData.point || "");
        setStatus(courseData.status ?? 1);
      } else {
        // Creating new course; clear fields
        setTitle("");
        setCourseFee("");
        setOfferFee("");
        setDuration("");
        setPoint("");
        setStatus(1);
      }
      setSubmitError(null);
    }
  }, [isOpen, courseData]);

  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);
    if (!title || !courseFee || !offerFee || !duration || !point) {
      setSubmitError("All fields are required.");
      setSubmitLoading(false);
      return;
    }

    setSubmitLoading(true);
    try {
      if (courseData) {
        await UpdateCourse({
          course_id: courseData.id,
          title,
          course_fee: courseFee,
          offer_fee: offerFee,
          duration,
          point: Number(point),
          status:status,
        });
        toast.success("Course Updated Successfully");
      } else {
        // Create mode
        await addCourses({
          title,
          course_fee: courseFee,
          offer_fee: offerFee,
          duration,
          point: Number(point),
        });
        toast.success("Course Created Successfully");
      }
      onClose();
      fetchCourses();
      // updateTest();
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to create courses"
      );
    } finally {
      setSubmitLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-8 shadow-lg max-h-[120vh] overflow-y-auto sm:max-h-[90vh]">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold ">
          {courseData ? "Edit Course" : "Create Course"}
        </h2>
        <p className="text-gray-400 mb-7">
          Manage course details and create.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              //   placeholder="15"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            {/* {loading && <p>Loading...</p>} */}
            {error && <p className="text-red-600">{error}</p>}
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Course Fee
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              //   placeholder="15"
              value={courseFee}
              onChange={(e) => setCourseFee(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Offer Fee
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={offerFee}
              onChange={(e) => setOfferFee(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Duration
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              //   placeholder="15"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Point
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              //   placeholder="15"
              value={point}
              onChange={(e) => setPoint(e.target.value)}
              required
            />
          </div>
          {courseData && (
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
                <option value={1}>Active</option>
                <option value={0}>Inactive</option>
              </select>
            </div>
          )}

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
              {submitLoading ? "Saving..." : courseData ? "Update" : "Create"}
            </button>
          </div>
          {submitError && (
            <div className="text-red-600 text-sm mt-2">{submitError}</div>
          )}
        </form>
      </div>
    </div>
  );
}

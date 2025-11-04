"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import {
  MdOutlineNumbers,
  MdOutlineTimer,
  MdOutlineInstallMobile,
  MdAccessTime,
} from "react-icons/md";
import { IoCalendarNumberOutline, IoCheckmarkDoneSharp } from "react-icons/io5";
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { FiMessageCircle } from "react-icons/fi";
import { GrLocation } from "react-icons/gr";
import { LuUsersRound } from "react-icons/lu";
import { SiWikibooks } from "react-icons/si";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { toast } from "react-toastify";
import { EnquiryPayload, useEnquiryStore } from "@/store/useEnquiryStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { SlCalender } from "react-icons/sl";

enum RemarkEnum {
  option0 = "---Select Remark---",
  option1 = "Interested, will join next week.",
  option2 = "Needs more information about the course.",
  option3 = "Looking for a discount.",
  option4 = "Will discuss with parents and confirm.",
}

const enquirySchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name should be at least 3 characters"),
  phone: yup
    .string()
    .required("Mobile is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  // email: yup.string().required("Email is required").email("Enter a valid email"),
  course: yup.number().typeError("Select a course").required("Select a course"),
  source: yup.number().typeError("Select a source").required("Select a source"),
  branch: yup.number().typeError("Select a branch").required("Select a branch"),
  followup_date: yup
    .date()
    .required("Follow-up date required")
    .typeError("Invalid date"),
  remarks: yup
    .string()
    .required("Remark required")
    .notOneOf(["---Select Remark---"], "Select a valid remark"),
});

export default function Enquiry({
  onSuccess,
  setActiveTab,
}: {
  onSuccess?: () => void;
  setActiveTab?: (tab: number) => void;
}) {
  const {
    courses,
    sources,
    branches,
    fetchCourses,
    fetchSources,
    fetchBranches,
    addEnquiry,
    loading,
  } = useEnquiryStore();
  // console.log("Fetched courses:", courses);
  // console.log("Fetched sources:", sources);
  // console.log("Fetched branches:", branches);

  // const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [localLoading, setLocalLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(enquirySchema),
    mode: "onChange",
    defaultValues: {
      enquiry_date: new Date().toISOString().slice(0, 10),
    },
  });

  useEffect(() => {
    fetchCourses();
    fetchSources();
    fetchBranches();
  }, [fetchCourses, fetchSources, fetchBranches]);
  // console.log(courses)

  // const onSubmit = async (data: EnquiryPayload) => {
  //   setLocalLoading(true);
  //   try {
  //     await addEnquiry(data);
  //     toast.success("Form submitted successfully!");
  //     if (setActiveTab) setActiveTab(1);
  //     reset();
  //     if (onSuccess) onSuccess();
  //   } finally {
  //     setLocalLoading(false);
  //   }
  // };

  const onSubmit = async (data: EnquiryPayload) => {
    setLocalLoading(true);
    try {
      await addEnquiry(data);
      toast.success("Form submitted successfully!");
      if (setActiveTab) setActiveTab(1);
      reset();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      const serverMessage = err.serverMessage ?? "Submission failed";
      // console.log(serverMessage);

      if (/phone|mobile|already/i.test(serverMessage)) {
        setError("phone", { type: "server", message: serverMessage });
      } else {
        toast.error(serverMessage);
      }
    }
  };

  // const selectedCourseDetails = courses?.find(
  //   (c) => Number(c.id) === selectedCourseId
  // );
  const selectedCourseDetails = Array.isArray(courses)
    ? courses.find((c) => Number(c.id) === selectedCourseId)
    : undefined;

  return (
    <>
      <div className="flex justify-center">
        {/* <h2 className="inline-block px-6 w-4xl text-3xl rounded-xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 py-3 font-semibold text-center text-white mb-4 drop-shadow">
            Student Enquiry Form
          </h2> */}
      </div>

      <div className="bg-gray-100 flex items-center justify-center px-4 py-6 inset-shadow-lg rounded-lg">
        <div className="w-full max-w-5xl rounded-2xl p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name + Email + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  <FaRegUser />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                </div>
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs">Name is required</p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-1">
                  <MdOutlineInstallMobile />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile Number
                  </label>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  {...register("phone", { required: true })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs">
                    {errors.phone?.message
                      ? String(errors.phone.message)
                      : "Mobile is required"}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  <SlCalender />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Enquiry Date
                  </label>
                </div>
                {/* <input
                    type="email"
                    {...register("email", { required: true })}
                    className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                  /> */}
                <input
                  type="date"
                  {...register("enquiry_date")}
                  className="w-full border-0 bg-gray-200 border-b-2 border-gray-300 px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none cursor-not-allowed"
                  readOnly
                />
                {errors.email && (
                  <p className="text-red-500 text-xs">Email is required</p>
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <SiWikibooks />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Course
                  </label>
                </div>
                <select
                  {...register("course", {
                    valueAsNumber: true,
                    required: true,
                  })}
                  onChange={(e) => setSelectedCourseId(Number(e.target.value))}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                >
                  <option value="">-- Select Course --</option>
                  {/* {courses?.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))} */}
                  {Array.isArray(courses) ? (
                    courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))
                  ) : (
                    <option disabled>Loading courses...</option>
                  )}
                </select>
                {errors.course && (
                  <p className="text-red-500 text-xs">Select course</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  <LuUsersRound />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Source
                  </label>
                </div>
                <select
                  {...register("source", {
                    valueAsNumber: true,
                    required: true,
                  })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                >
                  <option value="">-- Select Source --</option>
                  {/* {sources?.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))} */}
                  {Array.isArray(sources) ? (
                    sources.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>Loading sources...</option>
                  )}
                </select>
                {errors.source && (
                  <p className="text-red-500 text-xs">Select source</p>
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <GrLocation />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Branch
                  </label>
                </div>
                <select
                  {...register("branch", {
                    valueAsNumber: true,
                    required: true,
                  })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                >
                  <option value="">-- Select Branch --</option>
                  {/* {branches?.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))} */}
                  {Array.isArray(branches) ? (
                    branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>Loading branches...</option>
                  )}
                </select>
                {errors.branch && (
                  <p className="text-red-500 text-xs">Select branch</p>
                )}
              </div>
            </div>

            {/* Remark */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  <IoCalendarNumberOutline />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Next Follow-Up Date
                  </label>
                </div>
                <input
                  type="date"
                  {...register("followup_date", { required: true })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                />
                {errors.followup_date && (
                  <p className="text-red-500 text-xs">
                    Follow-up date required
                  </p>
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <FiMessageCircle />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Remark
                  </label>
                </div>
                <select
                  {...register("remarks", { required: true })}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none"
                >
                  {Array.isArray(Object.values(RemarkEnum))
                    ? Object.values(RemarkEnum).map((remark) => (
                        <option key={remark} value={remark}>
                          {remark}
                        </option>
                      ))
                    : null}
                </select>
                {errors.remarks && (
                  <p className="text-red-500 text-xs">Remark required</p>
                )}
              </div>
            </div>

            {/* Course Details */}
            {selectedCourseDetails && (
              <div className="bg-emerald-300 rounded-xl mt-4">
                <div className="flex flex-col md:flex-row justify-between px-4 py-4 text-gray-700 font-bold">
                  <div className="flex items-center py-2 md:py-0 gap-1">
                    <RiMoneyRupeeCircleLine className="text-2xl text-black" />
                    Course Fees: {selectedCourseDetails.course_fee}
                  </div>
                  <div className="flex items-center py-2 md:py-0 gap-1">
                    <RiMoneyRupeeCircleLine className="text-2xl text-black" />
                    Offer Fees: {selectedCourseDetails.offer_fee}
                  </div>
                  <div className="flex items-center py-2 md:py-0 gap-1">
                    <MdAccessTime className="text-2xl text-black" />
                    Duration: {selectedCourseDetails.duration} Months
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-[#e32026] cursor-pointer text-white text-sm font-semibold py-2 px-8 rounded-full transition-all duration-300 shadow-md hover:shadow-xl"
              >
                {localLoading ? "Submiting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

"use client";
import { useStudentStore } from "@/store/useStudentStore";
import React, { useEffect } from "react";

export default function ProfileCard() {
  const { fetchUserDetail, user } = useStudentStore();
    useEffect(() => {
      document.title = `Profile || Student`;
    }, []);

  useEffect(() => {
    fetchUserDetail();
  }, []);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading user profile...
      </div>
    );
  }

  const u = user[0];

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#F6FAEF] py-10">
      <div className="w-full max-w-md relative">
        <div className="rounded-[32px] overflow-hidden shadow-2xl bg-white">
          <div className="relative h-40 bg-red-700 rounded-t-[32px] flex flex-col items-center justify-end">
            <div className="absolute  left-1/2 top-28 -translate-x-1/2 w-28 h-28  z-20 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-200"> 
              {u?.photo ? (
                <img
                  src={u?.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-gray-300 font-bold text-5xl text-gray-700"> 
                  {u?.name ? u.name.charAt(0) : "U"}
                </div>
              )}
            </div>
            <svg
              className="absolute -bottom-1 left-0 w-full"
              height="44"
              width="100%"
              viewBox="0 0 300 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0 22C50 44 250 0 300 22V44H0V22Z"
                fill="#F6FAEF"
                opacity="0.7"
              />
            </svg>
          </div>

          <div className="pt-20 pb-9 px-8 text-center"> 
            <div className="font-semibold text-2xl text-gray-800">{u?.name}</div> 
            <div className="text-gray-400 mb-4 text-sm">{u?.enrollment_no}</div>

            <div className="space-y-3  text-gray-700 text-base"> 
              <div><span className="font-bold ">Email:</span> {u?.email}</div>
              <div><span className="font-bold text-left">Phone:</span> {u?.phone}</div>
              <div><span className="font-bold">Father's Name:</span> {u?.father_name}</div>
              <div><span className="font-bold">Mother's Name:</span> {u?.mother_name}</div>
              <div><span className="font-bold">Course:</span> {u?.course_name}</div>
              <div><span className="font-bold">Batch:</span> {u?.batch_name}</div>
              <div><span className="font-bold">Branch:</span> {u?.branch_name}</div>
            </div>
            <div className="mt-6 text-xs text-gray-500">Student at <span className="text-red-600">Vedantsri</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

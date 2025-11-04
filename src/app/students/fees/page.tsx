"use client";
import { useStudentStore } from "@/store/useStudentStore";
import React, { useEffect } from "react";

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );

const TestimonialCard = () => {
  const quotes = [
    {title:  "Success speaks louder than promises, and our students’ achievements are the proof."},
    {title:  "Our credibility is measured by the milestones our learners accomplish with us."},
    {title:  "Every student’s journey adds to the growing story of our institute’s success."},
    {title:  "True results, not words, are what set us apart as an institute."},
    {title:  "Trust is built on genuine student experiences and real growth stories."},
  ];
  const { fetchFeesDetail, fees,loading  } = useStudentStore();


  useEffect(() => {
    document.title = `Fees || Student`;
  }, []);
  // useEffect(() => {
  //   fetchFeesDetail();
  // }, [fetchFeesDetail]);

  useEffect(() => {
  if (!fees || fees.length === 0) {
    fetchFeesDetail();
  }
}, [fetchFeesDetail, fees]);


      if (loading) {
    return <LoadingSpinner />;
  }

  if (!fees || fees.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <p className="text-gray-500">No fee details available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-center">
        {fees.map((item: any, index: any) => (
          <div
            key={index}
            className="relative w-full max-w-xs mx-auto p-6 rounded-3xl bg-white shadow-2xl border border-gray-100"
          >
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
              <img className="w-20 h-20" src="/assets/pins.png" alt="Pin" />
            </div>
            <div className="mt-4 px-4 py-3 text-center">
              <div className="text-orange-400 font-bold text-xl mb-2">{index + 1}</div>
              <div className="font-medium text-xl">{item.type}</div>
              <div className="font-bold text-2xl">₹{item.amount}</div>
              <div className="font-medium text-lg">{item.created_at}</div>

              <div className="mt-3 text-sm text-gray-500 leading-relaxed whitespace-pre-line">
                {quotes[index % quotes.length].title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCard;

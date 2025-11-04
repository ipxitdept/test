"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
// import { StudentData,  } from "@/utils/dummyStudentData";

export default function AdmissionPage() {
  const params = useParams(); 
  const { enrollNo } = params;

  const [student, setStudent] = useState<any | null>(null);

  // useEffect(() => {
  //   const found = dummyStudentData.find((s) => s.enrollNo === enrollNo);
  //   setStudent(found || null);
  // }, [enrollNo]);

  if (!student) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold">Student Not Found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Admission Details - {student.studentName}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="font-bold">Enroll No:</label> {student.enrollNo}
        </div>
        <div>
          <label className="font-bold">Admission Date:</label> 01/08/2025
        </div>
        {/* <div>
          <label className="font-bold">Guardian Name:</label> {student.fatherName || "N/A"}
        </div>
        <div>
          <label className="font-bold">Guardian Mobile:</label> {student.guardianMobile || "N/A"}
        </div> */}
        <div>
          <label className="font-bold">Batch Timing:</label> {student.batchTiming}
        </div>
        <div>
          <label className="font-bold">Course:</label> {student.course}
        </div>
        <div>
          <label className="font-bold">Course Fee:</label> ₹{student.courseFee}
        </div>
        <div>
          <label className="font-bold">Paid Fees:</label> ₹{student.paidFees}
        </div>

        <div className="mt-4">
          <img
            src={student.photo}
            alt={student.studentName}
            className="w-32 h-32 rounded-md border"
          />
        </div>
      </div>
    </div>
  );
}

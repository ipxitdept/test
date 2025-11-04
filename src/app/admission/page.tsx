"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
type AdmissionFormData = {
  fathersName: string;
  mothersName: string;
  guardianMobile: string;
  batchTiming: string;
  paidFees: number;
  photo: FileList;
};

export default function AdmissionPage() {
  //   const searchParams = useSearchParams();
  //   const name = searchParams.get("name");
  //   const course = searchParams.get("course");
  const [courseFees, setCourseFees] = useState(2000);
  const [paidFee, setPaidFee] = useState(0);
  const [dueFee, setDueFee] = useState(0);
  const [nextInstallmentFee, setNextInstallmentFee] = useState("");
  useEffect(() => {
    setDueFee(courseFees - paidFee);
    const today = new Date();
    let nextDate = new Date(today);
    if (paidFee > 500) {
      nextDate.setDate(today.getDate() + 20);
    } else if (paidFee === 500) {
      nextDate.setDate(today.getDate() + 5);
    }
    if (paidFee >= courseFees / 2) {
      nextDate.setDate(today.getDate() + 30);
    }
    setNextInstallmentFee(nextDate.toLocaleDateString());
  }, [paidFee, courseFees]);
  // const handleAdmissionSubmit = () => {};
   const handleAdmissionSubmit = (data: AdmissionFormData) => {
      // onAddEnquiry(data);
      // console.log("Form Data", data);
      toast.success('Form submitted successfully!');
      reset();
    };
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<AdmissionFormData>({
    defaultValues:{
      fathersName:"Mr.  ",
      mothersName:"Mrs.  "
    }
  });

  const paidFees = watch("paidFees", 0);
  return (
    <>
      <div className="flex justify-center mt-10 mx-5">
        <h2 className="inline-block px-6 w-4xl text-3xl rounded-xl bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% py-3 font-semibold text-center text-white mb-4 drop-shadow ">
          Student Admission Form
        </h2>
      </div>
      <div className=" bg-gray-100 flex items-center justify-center px-4 py-6 inset-shadow-lg rounded-lg mx-5 md:mx-9 ">
        <div className="w-full max-w-9xl rounded-2xl p-8 ">
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineNumbers /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Serial Number
                  </label>
                </div>
                <input
                  type="text"
                  required
                  readOnly
                  defaultValue="12345"
                  //   {...register("SerialNumber")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <IoCalendarNumberOutline /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Admission Date & Time
                  </label>
                </div>
                <input
                  type="date"
                  required
                  //   {...register("enquiryDate")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineTimer /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Enroll Number
                  </label>
                </div>
                <input
                  type="text"
                  required
                  readOnly
                  defaultValue="12abc345"
                  //   {...register("enquiryTime")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineNumbers /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Course Fees
                  </label>
                </div>
                <input
                  type="text"
                  required
                  readOnly
                  //   {...register("SerialNumber")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <IoCalendarNumberOutline /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Father's Name
                  </label>
                </div>
                <input
                  type="text"
                  required
                  {...register("fathersName")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineTimer /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mother's Name
                  </label>
                </div>
                <input
                  type="text"
                  required
                  {...register("mothersName")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineNumbers /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Guardian's Mobile
                  </label>
                </div>
                <input
                  type="text"
                  required
                  readOnly
                  {...register("guardianMobile")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <IoCalendarNumberOutline /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Batch Timing
                  </label>
                </div>
                <input
                  type="text"
                  required
                  {...register("batchTiming")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineTimer /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Paid Fees
                  </label>
                </div>
                <input
                  type="text"
                  required
                  {...register("paidFees")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineNumbers /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Due Fees
                  </label>
                </div>
                <input
                  type="text"
                  required
                  readOnly
                  //   {...register("SerialNumber")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
                <p>{dueFee}</p>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {/* <IoCalendarNumberOutline /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Next Installment Date
                  </label>
                </div>
                <input
                  type="text"
                  required
                  //   {...register("enquiryDate")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
              <p>{nextInstallmentFee}</p>
              <div>
                <div className="flex items-center gap-1">
                  {/* <MdOutlineTimer /> */}
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Photo
                  </label>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  required
                  {...register("photo")}
                  // onChange={handleChange}
                  className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm text-[#09327f] focus:border-sky-400 focus:outline-none placeholder:text-[#09327f80]"
                  // placeholder="Enter your name"
                />
              </div>
            </div>
            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-[#09327f] hover:bg-blue-600 text-[white] text-sm font-semibold py-2 px-8 rounded-full transition-all duration-300 shadow-md hover:shadow-xl"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>

   
  );
}

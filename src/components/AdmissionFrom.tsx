import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useEnquiryStore } from "@/store/useEnquiryStore";

interface AdmissionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: any | null;
  selectedFeesDetail: any;
  onSubmit: (data: any) => Promise<void>;
  branches: any[];
  batch: any[];
  showPaymentSection?: boolean;
}

const admissionSchema = yup.object({
  father_name: yup.string().required("Father's name is required").min(2),
  student_id: yup.string().when("$mode", {
    is: "update",
    then: (schema) => schema.required(),
  }),
  mother_name: yup.string().required("Mother's name is required").min(2),
  father_phone: yup
    .string()
    .required("Guardian's mobile is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  phone: yup
    .string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  batch: yup.string().required("Batch timing is required"),
  paid_fee: yup
    .number()
    .typeError("Paid fee must be a number")
    .required("Paid fee is required")
    .min(0),
  branch: yup.string().required("Branch is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  admission_date: yup
    .string()
    .required("Admission date is required")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  profile_image: yup
    .mixed()
    .test("fileSize", "File size must be between 100KB and 180KB", (files) => {
      const fileList = files as FileList | undefined;
      if (!fileList || fileList.length === 0) return true;
      const size = fileList[0].size;
      return size >= 100 * 1024 && size <= 180 * 1024;
    })
    .test("fileType", "Unsupported file format", (files) => {
      const fileList = files as FileList | undefined;
      if (!fileList || fileList.length === 0) return true;
      return ["image/jpeg", "image/png", "image/jpg"].includes(
        fileList[0].type
      );
    }),
});

const checkImageDimension = (file: File) => {
  return new Promise<boolean>((resolve) => {
    const img = new Image();
    img.onload = function () {
      const { width, height } = img;
      const passWidth = 405;
      const passHeight = 345;
      const tolerance = 30; // pixels tolerance
      const validWidth = Math.abs(width - passWidth) <= tolerance;
      const validHeight = Math.abs(height - passHeight) <= tolerance;
      resolve(validWidth && validHeight);
    };
    img.onerror = function () {
      resolve(false);
    };
    img.src = URL.createObjectURL(file);
  });
};

const AdmissionFrom: React.FC<AdmissionFormModalProps & { mode?: string }> = ({
  mode = "create",
  isOpen,
  onClose,
  studentName,
  selectedFeesDetail,
  onSubmit,
  branches,
  batch,
  showPaymentSection = true,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
    clearErrors,
    setValue,
  } = useForm({
    resolver: yupResolver(admissionSchema, { context: { mode } }),
    mode: "onBlur",
  });

  useEffect(() => {
    if (selectedFeesDetail) {
      setValue("email", selectedFeesDetail.email || "");
      setValue("branch", selectedFeesDetail.branch || "");
      setValue("paid_fee", selectedFeesDetail.paid_fees || "");
      setValue("father_name", selectedFeesDetail.father_name || "");
      setValue("mother_name", selectedFeesDetail.mother_name || "");
      setValue("father_phone", selectedFeesDetail.father_phone || "");
      setValue("batch", selectedFeesDetail.batch || "");
      setValue("phone", selectedFeesDetail.phone || "");
      const today = new Date().toISOString().slice(0, 10);
      setValue("admission_date", today);
    }
  }, [selectedFeesDetail, setValue]);

  const paidFeeAlready = Number(selectedFeesDetail?.paid_fees ?? 0) > 0;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onFormSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Custom onChange handler for profile image input for dimension validation
  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const isDimensionValid = await checkImageDimension(file);
      if (!isDimensionValid) {
        setError("profile_image", {
          type: "manual",
          message:
            "Image dimensions must be approximately passport size (1.35'' x 1.15'')",
        });
      } else {
        clearErrors("profile_image");
      }
    }
  };

  if (!isOpen || !selectedFeesDetail) return null;

  return (
    <div className="fixed inset-0 flex items-center bg-black/10 backdrop-blur justify-center p-4 z-50">
      <div className="relative bg-white rounded-2xl sm:p-8 p-6 shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute cursor-pointer right-5 top-5 text-xl text-gray-700 hover:text-black"
        >
          &#10005;
        </button>
        <h2 className="text-lg sm:text-2xl font-semibold mb-10">
          {mode === "update"
            ? "Update Student Detail"
            : "Create Admission Form"}{" "}
          - <span className="text-gray-600">{studentName}</span>
        </h2>
        <div className="flex flex-col sm:flex-row rounded-lg mb-6 bg-gray-50 justify-center items-center px-5 py-4 space-y-4 sm:space-y-0 sm:space-x-0">
          <div className="flex-1 text-center">
            <div className="text-green-600 text-md mb-1">Total Fees</div>
            <div className="text-2xl font-bold">Rs {selectedFeesDetail.total_fees}</div>
          </div>
        </div>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mode === "update" && (
              <input
                type="hidden"
                {...register("student_id")}
                value={selectedFeesDetail?.id}
              />
            )}

            {mode !== "update" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Father's Name
                  </label>
                  <div className="flex items-center border-b-2 border-gray-300 focus-within:border-sky-400">
                    <span className="select-none text-gray-600 px-2">Mr.</span>
                    <input
                      type="text"
                      {...register("father_name")}
                      className="w-full border-0 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                  {errors.father_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.father_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mother's Name
                  </label>
                  <div className="flex items-center border-b-2 border-gray-300 focus-within:border-sky-400">
                    <span className="select-none text-gray-600 px-2">Mrs.</span>
                    <input
                      type="text"
                      {...register("mother_name")}
                      className="w-full bg-transparent px-0 py-2 text-sm outline-none"
                    />
                  </div>
                  {errors.mother_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.mother_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Guardian's Mobile
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    {...register("father_phone")}
                    className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
                  />
                  {errors.father_phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.father_phone.message}</p>
                  )}
                </div>

                {showPaymentSection && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Paid Fees
                    </label>
                    <input
                      type="text"
                      {...register("paid_fee")}
                      readOnly={paidFeeAlready}
                      className={`w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:outline-none ${
                        paidFeeAlready ? "bg-gray-100 cursor-not-allowed" : "focus:border-sky-400"
                      }`}
                    />
                    {errors.paid_fee && (
                      <p className="text-red-500 text-xs mt-1">{errors.paid_fee.message}</p>
                    )}
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Batch Timing
              </label>
              <select
                {...register("batch")}
                className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
              >
                <option value="" disabled>
                  -- Select Batch --
                </option>
                {batch.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
              {errors.batch && (
                <p className="text-red-500 text-xs mt-1">{errors.batch.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Branch
              </label>
              <select
                {...register("branch")}
                className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
              >
                <option value="" disabled>
                  -- Select Branch --
                </option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              {errors.branch && (
                <p className="text-red-500 text-xs mt-1">{errors.branch.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                {...register("email")}
                className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                maxLength={10}
                {...register("phone")}
                className="w-full border-0 border-b-2 border-gray-300 bg-transparent px-0 py-2 text-sm focus:border-sky-400 focus:outline-none"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
              )}
            </div>

            {mode !== "update" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Admission Date
                  </label>
                  <input
                    type="date"
                    {...register("admission_date")}
                    className="w-full border-0 border-b-2 border-gray-300 bg-gray-100 px-0 py-2 text-sm text-gray-600"
                  />
                  {errors.admission_date && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.admission_date.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Profile Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    {...register("profile_image")}
                    onChange={(e) => {
                      register("profile_image").onChange(e);
                      onFileChange(e);
                    }}
                    className="w-full text-sm text-gray-600
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-gray-300 file:text-gray-700"
                  />
                  {errors.profile_image && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.profile_image.message}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="mt-10 flex justify-center">
            <div className="px-10">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer ${
                  isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting
                  ? "Submitting..."
                  : mode === "update"
                  ? "Update"
                  : "Admit"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdmissionFrom;

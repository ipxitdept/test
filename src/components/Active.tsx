import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaUserAlt } from "react-icons/fa";
import AdmissionFrom from "./AdmissionFrom";
import { useRouter } from "next/navigation";
import { CiPhone } from "react-icons/ci";
import { GrLocation } from "react-icons/gr";
import { CiEdit } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { MdCancel } from "react-icons/md";
// import { Inputs } from "./Enquiry";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import UpdateEnquiryModal from "./UpdateEnquiryModal";
import CancelEnquiryModal from "./CancelEnquiryModal";
import {
  EnquiryDetails,
  EnquiryPayload,
  useEnquiryStore,
} from "@/store/useEnquiryStore";
import EnquiryDetailModal from "./EnquiryDetailModal";
import { FiEdit } from "react-icons/fi";

const admissionSchema = yup.object({
  father_name: yup
    .string()
    .required("Father's name is required")
    .min(2, "Must be at least 2 characters"),
  mother_name: yup
    .string()
    .required("Mother's name is required")
    .min(2, "Must be at least 2 characters"),
  father_phone: yup
    .string()
    .required("Guardian's mobile is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  batch: yup.string().required("Batch timing is required"),
  paid_fee: yup
    .number()
    .typeError("Paid fee must be a number")
    .required("Paid fee is required")
    .min(0, "Paid fee cannot be negative"),
  // photo: yup
  //   .mixed()
  //   .test("required", "Photo is required", (value) => value && value.length > 0)
  //   .test("fileSize", "File too large", (value) => value && value[0]?.size <= 2000000)
  //   .test("fileType", "Unsupported File Format", (value) =>
  //     value && ["image/jpeg", "image/png", "image/jpg"].includes(value[0]?.type)
  //   ),
  branch: yup.string().required("Branch is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
});

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#3396D3",
      color: "white",
      //  color: "black",
      fontSize: "16px",
      fontWeight: "bold",
    },
  },
  cells: {
    style: {
      fontSize: "14px",
      padding: "10px",
    },
  },
  rows: {
    style: {
      minHeight: "50px", // Row height
    },
  },
};
type AdmissionFormData = {
  father_name: string;
  mother_name: string;
  father_phone: string;
  batch: string;
  paid_fee: number;
  photo: FileList;
  branch: string;
  email: string;
};

const Active = ({ setActiveTab }: { setActiveTab: (tab: number) => void }) => {
  const {
    enquiries,
    fetchEnquiries,
    loading,
    total,
    updateFollowUp,
    cancelEnquiry,
  } = useEnquiryStore();
  // useEffect(() => {
  //   fetchEnquiries(1);
  // }, [fetchEnquiries]);

  // console.log(enquiries);

  const enquiryStatus = 1;
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);


  // const handlePageChange = (newPage: number) => {
  //   console.log("Page Changed:", newPage);
  //   fetchEnquiries(1, newPage, 10);
  // };
  const router = useRouter();
  const { updateEnquiry } = useEnquiryStore();
  const { fetchBranches, fetchBatch, batch, branches } = useEnquiryStore();
  const [selectedFeesDetail, setSelectedFeesDetail] =
    useState<EnquiryDetails | null>(null);
  const [showFeesModal, setShowFeesModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [nextDate, setNextDate] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [enquiry, setEnquiry] = useState<any[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryDetails | null>(
    null
  );

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  // console.log(selectedRow.followups?.map((f: any) => f.followup_date) || [])

  useEffect(() => {
    fetchEnquiries(enquiryStatus, page, perPage);
  }, [enquiryStatus, page, perPage, fetchEnquiries]);
  // Open update modal
  function openUpdateModal(row: any) {
    setSelectedRow(row);
     setNextDate(row.followup_date.split(" ")[0]);
    setShowUpdateModal(true);
  }
const handleFollowUpUpdate = async (student_id: string, date: string) => {
  await updateFollowUp(student_id, date);
  const updatedEnquiries = await fetchEnquiries(enquiryStatus, page, perPage);
  const updatedSelectedRow = updatedEnquiries.find((e: any) => e.id === student_id);
  setEnquiry(updatedEnquiries);
  setSelectedRow(updatedSelectedRow);
  setShowUpdateModal(false);
};

  // Open enquiry detail modal
  function openEnquiryModal(row: any) {
    setSelectedEnquiry(row);
    setShowEnquiryModal(true);
  }

  function closeUpdateModal() {
    setShowUpdateModal(false);
  }

  function closeEnquiryModal() {
    setShowEnquiryModal(false);
  }

  const handleAdmissionSubmit = async (data: any) => {
    if (!selectedFeesDetail) return;
    const formData = new FormData();
    formData.append("student_id", String(selectedFeesDetail.id));
    formData.append("father_name", String(data.father_name));
    formData.append("mother_name", String(data.mother_name));
    formData.append("father_phone", String(data.father_phone));
    formData.append("branch", String(data.branch));
    formData.append("batch", String(data.batch));
    formData.append("paid_fee", String(data.paid_fee));
    formData.append("email", String(data.email || ""));
    formData.append("phone", String(data.phone || ""));
    formData.append("admission_date", String(data.admission_date || ""));

    if (data.profile_image && data.profile_image.length > 0) {
      formData.append("photo", data.profile_image[0]);
    }
    try {
      await useEnquiryStore
        .getState()
        .updateEnquiry(selectedFeesDetail.id, formData);
      toast.success("Admission completed successfully!");
      // for (const pair of formData.entries()) {
      //   console.log(`${pair}: ${pair[1]}`);
      // }
      setShowAdmissionModal(false);
      reset();
      // await fetchEnquiries(enquiryStatus, page, perPage);
      setActiveTab(2);
      // fetchEnquiries(1, page, 10);
    } catch (error) {
      toast.error("Failed to complete admission!");
    }
  };

  const {
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(admissionSchema),
    mode: "onBlur",
  });

  useEffect(() => {
    fetchBatch();
    if (selectedFeesDetail) {
      setValue("email", selectedFeesDetail.email || "");
      setValue("branch", selectedFeesDetail.branch || "");
    }
  }, [selectedFeesDetail, setValue, fetchBatch]);

//  async function updateHandler() {
//     // updateFollowUp(selectedRow.id, nextDate);
//     // await fetchEnquiries(enquiryStatus, page, perPage);
//     // setShowUpdateModal(false);
//     if (!selectedRow) return;
//   await updateFollowUp(selectedRow.id, nextDate);
//   setNextDate(nextDate); // Sync the date here explicitly if needed
//   await fetchEnquiries(enquiryStatus, page, perPage);
//   setShowUpdateModal(false);
//   }
  function openCancelModal(row: any) {
    setSelectedRow(row);
    setShowCancelModal(true);
  }
  function closeCancelModal() {
    setShowCancelModal(false);
  }
  const handleConfirmCancel = async () => {
    setCancelLoading(true);
    await cancelEnquiry(selectedRow.id, cancelReason);
    toast.success("Enquiry cancelled successfully!");
    // fetchEnquiries(1);
    setActiveTab(3);
    await fetchEnquiries(3,1,10);
    setShowCancelModal(false);
    // setCancelLoading(false);
  };

  const handleAdmissionClick = (row: any) => {
    setSelectedFeesDetail(row);
    setShowAdmissionModal(true);
  };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );

  const columns = [
    // {
    //   name: "Enrollment Number",
    //   width: "200px",
    //   selector: (row: any) => row.enrollment_no,
    // },
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      // width: "110px",
      wrap: true,
      grow:-2
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
      // width: "180px",
      wrap: true,
      // grow:-2
    },
    {
      name: "Mobile",
      // width: "150px",
      wrap: true,
      // grow:-1,
      selector: (row: any) => row.phone,
      cell: (row: any) => (
        <span className="flex items-center gap-1">
          <CiPhone className="text-xl text-black font-semibold" />
          {row.phone}
        </span>
      ),
    },
    {
      name: "Course",
      // width: "150px",
      wrap: true,
      selector: (row: any) => row.course_name,
      cell: (row: any) => (
        <span className="flex items-center gap-1 flex-col">
          {row.course_name}
          <span className="flex items-center gap-1 text-gray-500 text-sm font-medium">
            <GrLocation className="inline text-base" />
            {row.branch_name}
          </span>
        </span>
      ),
    },
    // {
    //   name: "Follow Up",
    //   // width: "110px",
    //   wrap: true,
    //   selector: (row: any) => row.followup_date.split(" ")[0],
    // },
    // {
    //   name: "Status",
    //   // width: "150px",
    //   wrap: true,
    //   selector: (row: any) => (
    //     <span className=" items-center inline-block justify-center text-white bg-red-700 px-2 py-2 rounded-full">
    //       {row.status === "1" ? "Not taken" : row.status}
    //     </span>
    //   ),
    // },
    {
      name: "Action",
      cell: (row: any) => (
        <div className="flex flex-col md:flex-row gap-1 md:flex-nowrap flex-wrap md:gap-0.5 md:justify-center justify-center">
          <button
            onClick={() => handleAdmissionClick(row)}
            className="inline-flex items-center gap-1 bg-[#067d51] text-white px-4 py-2 font-semibold rounded outline-1 cursor-pointer w-full md:w-auto whitespace-nowrap"
          >
            <AiOutlineUserAdd />
            Admit
          </button>
          <button
            onClick={() => openUpdateModal(row)}
            className="bg-transparent text-2xl text-center text-blue-600 px-2 py-1 font-semibold rounded outline-0  cursor-pointer"
          >
            <FiEdit />
          </button>
          {/* <UpdateEnquiryModal
            isOpen={showUpdateModal}
            onClose={closeUpdateModal}
            student_id={selectedRow?.id ? String(selectedRow.id) : ""}
            onUpdate={updateHandler}
            followup_date={nextDate}
            setNextDate={setNextDate}
            studentName={selectedFeesDetail?.name}
            previousDates={
              selectedRow?.followups?.map((f: any) => f.followup_date) || []
            }
          /> */}

          <button
            onClick={() => openEnquiryModal(row)}
            className="bg-transparent px-2 text-black font-semibold rounded hover:bg-gray-300 hover:text-black cursor-pointer"
          >
            <FaRegEye size={20} />
          </button>
          <EnquiryDetailModal
            isOpen={showEnquiryModal}
            onClose={closeEnquiryModal}
            data={selectedEnquiry!}
          />
          <button
            onClick={() => openCancelModal(row)}
            className="  text-red-700 px-2 font-semibold rounded hover:bg-gray-300 hover:text-black cursor-pointer"
          >
            <MdCancel size={20} />
          </button>
          <CancelEnquiryModal
            isOpen={showCancelModal}
            onClose={closeCancelModal}
            student_id={selectedRow?.id ? String(selectedRow.id) : ""}
            onConfirmCancel={handleConfirmCancel}
            reason={cancelReason}
            studentName={selectedRow?.name || ""}
            setReason={setCancelReason}
            loading={cancelLoading}
          />
        </div>
      ),
      ignoreRowClick: true,
    },
  ];
  return (
    <>
      {/* <div className="overflow-x-auto w-full"> */}
        {/* <div className="flex justify-center "></div> */}
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl">
          <DataTable
            columns={columns}
            data={enquiries}
            highlightOnHover
            customStyles={customStyles}
            progressPending={loading}
            progressComponent={<LoadingSpinner />}
            pagination
            responsive
            dense
            paginationServer
            paginationTotalRows={total ?? 0}
            paginationPerPage={perPage}
            paginationDefaultPage={page}
            paginationRowsPerPageOptions={[10, 15, 20, 25]}
            onChangePage={(p) => setPage(p)}
            onChangeRowsPerPage={(newPerPage) => {
              setPerPage(newPerPage);
              setPage(1);
            }}
            noDataComponent={
              loading ? (
                <LoadingSpinner />
              ) : (
                <div className="text-center text-gray-500 py-6 text-lg">
                  <div className="text-4xl flex justify-center items-center py-4">
                    <FaUserAlt />
                  </div>
                  <h6>No Student Data found</h6>
                  <p className="text-gray-400">
                    Only admission taken student will be visible here
                  </p>
                </div>
              )
            }
          />
        {/* </div> */}
      </div>

      {showAdmissionModal && selectedFeesDetail && (
        <AdmissionFrom
          isOpen={showAdmissionModal}
          onClose={() => setShowAdmissionModal(false)}
          selectedFeesDetail={selectedFeesDetail}
          onSubmit={handleAdmissionSubmit}
          branches={branches}
          batch={batch}
          showPaymentSection={true}
          studentName={selectedFeesDetail.name}
        />
      )}
      {showUpdateModal && selectedRow && (
  <UpdateEnquiryModal
    isOpen={showUpdateModal}
    onClose={closeUpdateModal}
    student_id={String(selectedRow.id)}
    followup_date={nextDate}
    setNextDate={setNextDate}
    studentName={selectedRow.name}
    previousDates={selectedRow.followups?.map((f: any) => f.followup_date) || []}
    onUpdate={handleFollowUpUpdate}
  />
)}
    </>
  );
};

export default Active;

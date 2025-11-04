"use client";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaRegEdit, FaRegEye, FaRegUser, FaUserAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import * as yup from "yup";
import { StudentsDetails, useEnquiryStore } from "@/store/useEnquiryStore";
import SearchBarStudent from "@/components/SearchBarStudent";
import { FaHand, FaIndianRupeeSign } from "react-icons/fa6";
import StaffStudentDetail from "@/components/StaffStudentDetail";
import InstallmentModal from "@/components/InstallmentModal ";
import AdmissionFrom from "@/components/AdmissionFrom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { LuGraduationCap } from "react-icons/lu";
import CancelEnquiryModal from "@/components/CancelEnquiryModal";
import StudentOnHold from "@/components/StudentOnHold";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#00809D",
      color: "white",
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
      // backgroundColor: "#FEFAE0",
      minHeight: "50px",
    },
  },
};

const customStylesOnHold = {
  headCells: {
    style: {
      backgroundColor: "#B95E82",
      color: "white",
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
      minHeight: "50px",
    },
  },
};

const StudentTab = () => {
  const router = useRouter();
  const {
    studentDetail,
    fetchStudentsDetails,
    fetchBranches,
    fetchBatch,
    loading,
    total,
    batch,
    branches,
    onHold,
  } = useEnquiryStore();
  // console.log(studentDetail);
  useEffect(() => {
    document.title = `Students`;
  }, []);

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  // console.log(studentDetail);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [showFeesModal, setShowFeesModal] = useState(false);
  const [editAdmission, setEditAdmission] = useState<any | null>(null);
  const [cancelAdmission, setCancelAdmission] = useState<any | null>(null);
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [selectedFeesDetail, setSelectedFeesDetail] = useState<any | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [cancelmodalOpen, setCancelModalOpen] = useState(false);
  const [detailStudent, setDetailStudent] = useState<any | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const [installmentModalOpen, setInstallmentModalOpen] = useState(false);
  const [selectedStudentForInstallment, setSelectedStudentForInstallment] =
    useState<any | null>(null);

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
    // paid_fee: yup
    //   .number()
    //   .typeError("Paid fee must be a number")
    //   .required("Paid fee is required")
    //   .min(0, "Paid fee cannot be negative"),
    branch: yup.string().required("Branch is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
  });

  const [filterName, setFilterName] = useState("");
  const [filterEnrollNo, setFilterEnrollNo] = useState("");
  const [activeTab, setActiveTab] = useState("Active Student");
  const [filterMobile, setFilterMobile] = useState("");
  const [filterCourse, setFilterCourse] = useState("");
  const [filterBatch, setFilterBatch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const enquiryStatus = activeTab === "On Hold" ? 4 : 2;

  useEffect(() => {
    fetchBranches();
    fetchBatch();
  }, [fetchBranches, fetchBatch]);
  useEffect(() => {
    fetchStudentsDetails(enquiryStatus, page, perPage);
  }, [enquiryStatus, page, perPage, fetchStudentsDetails]);

  const filteredByStatus = studentDetail.filter((student) => {
    const status = Number(student.status);
    if (activeTab === "Active Student") {
      return status === 2;
    }
    if (activeTab === "On Hold") {
      return status === 4;
    }
    return true;
  });

  const filteredStudents = filteredByStatus.filter((student) => {
    // console.log(student)
    return (
      (filterName === "" ||
        student.name?.toLowerCase().includes(filterName.toLowerCase())) &&
      (filterEnrollNo === "" ||
        student.enrollment_no?.toString().includes(filterEnrollNo)) &&
      (filterMobile === "" || student.phone?.includes(filterMobile)) &&
      (filterCourse === "" || student.course === filterCourse) &&
      (filterBatch === "" || student.batch === filterBatch)
    );
  });
  // console.log(filteredStudents)
  const {
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(admissionSchema),
    mode: "onBlur",
  });
  const handleAdmissionSubmit = async (data: any) => {
    if (!selectedFeesDetail) return;
    // console.log(selectedFeesDetail);
    const formData = new FormData();
    formData.append("student_id", String(selectedFeesDetail.id));
    formData.append("father_name", String(data.father_name));
    formData.append("mother_name", String(data.mother_name));
    formData.append("father_phone", String(data.father_phone));
    formData.append("branch", String(data.branch));
    formData.append("batch", String(data.batch));
    formData.append("paid_fee", String(data.paid_fee));
    formData.append("email", String(data.email || ""));
    formData.append("phone", String(data.phone));
    formData.append("admission_date", String(data.admission_date));

    if (data.photo && data.photo.length > 0) {
      formData.append("photo", data.photo[0]);
    }
    try {
      await useEnquiryStore
        .getState()
        .updateEnquiry(selectedFeesDetail.id, formData);
      toast.success("Detail Updated completed successfully!");
      for (const pair of formData.entries()) {
        // console.log(`${pair}: ${pair[1]}`);
      }
      setShowAdmissionModal(false);
      reset();
      // fetchStudentsDetails(2, 1, 10, "");
      fetchStudentsDetails(enquiryStatus, page, perPage);
    } catch (error) {
      toast.error("Failed to complete admission!");
    }
  };

  // console.log(filteredStudents)

  const colors = [
    "bg-gradient-to-b from-[#fc6c6c] to-[#f0a1a1]",
    "bg-gradient-to-b from-[#6fa4f7] to-[#5d87e8]",
    "bg-gradient-to-b from-[#f7b56f] to-[#f2973f]",
    "bg-gradient-to-b from-[#6ff7c4] to-[#3ff285]",
    "bg-gradient-to-b from-[#d66ffe] to-[#a23ff2]",
  ];

  // console.log(selectedStudent);
  function openDetailModal(row: any) {
    setDetailStudent(row);
    setDetailModalOpen(true);
  }

  const openStaffStudentModal = (student: any) => {
    // console.log("StudentTab selected student:", student);
    setEditAdmission(student);
    setModalOpen(true);
  };
  const openCancelStudentModal = (student: any) => {
    // console.log("openCancelStudentModal student:", student);
    setCancelAdmission(student);
    setCancelModalOpen(true);
  };

  // useEffect(() => {
  //   fetchStudentsDetails(2, 1, 10, "");
  // }, []);

  const handleViewFees = (student: StudentsDetails) => {
    setSelectedStudent(student);
    setShowFeesModal(true);
  };

  const openInstallmentModal = (student: any) => {
    setSelectedStudentForInstallment(student);
    setInstallmentModalOpen(true);
  };

  const handleCancelSubmit = async (data: {
    student_id: number;
    status: number;
  }) => {
    try {
      await onHold(data);
      toast.success("Status updated successfully");
      setCancelModalOpen(false);
      fetchStudentsDetails(enquiryStatus, page, perPage);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      grow: -2,
      // width: "110px",
    },
    {
      name: "Enroll No.",
      selector: (row: any) => row.enrollment_no,
      wrap:true,
      cell: (row: any) => (
        <span className="flex items-center gap-1 flex-col">
          {row.enrollment_no}
          <span className="flex items-center gap-1 text-gray-500 text-[10px] font-medium">
            <p>Email:</p>
            {row.email}
          </span>
          {/* <span className="flex items-center gap-1 text-gray-500 text-xs font-medium">
            <p> Adm by:</p>
            {row.admitted_staff_name}
          </span> */}
        </span>
      ),
      sortable: true,
      // width: "230px",
    },
    {
      name: "Detail",
      wrap:true,
      selector: (row: any) => row.name,
      cell: (row: any) => (
        <span className="flex items-center gap-1 flex-col">
          {row.name}
          <span className="flex items-center gap-1 text-gray-500 text-[10px] ">
            <p>Adm Date:</p>
            {row.admission_date?.split(" ")[0]}
          </span>
          <span className="flex items-center gap-1 text-gray-500 text-[10px] font-medium">
            <p> Adm by:</p>
            {row.admitted_staff_name}
          </span>
        </span>
      ),
      sortable: true,
      // width: "200px",
    },
    {
      name: "Course",
      wrap:true,
      selector: (row: any) => row.course_name,
      sortable: true,
      // width: "150px",
    },
    {
      name: "Batch",
      // width: "120px",
      wrap:true,
      selector: (row: any) => row.batch_name,
    },
    {
      name: "Fees",
      // width: "100px",
      selector: (row: any) => row.total_fees,
      cell: (row: any) => {
        const totalFee = Number(row.total_fees);
        const paidFee = Number(row.paid_fees);
        const dueFee = totalFee - paidFee;

        return (
          <span className="flex items-center gap-1 flex-col">
            <span className="flex items-center gap-1 text-gray-500 text-xs font-medium">
              <p>Paid:</p>
              {paidFee}
            </span>
            <span className="flex items-center gap-1 text-red-500 text-xs font-medium">
              <p>Due:</p>
              {dueFee > 0 ? dueFee : 0}
            </span>
          </span>
        );
      },
    },

    // { name: "Paid Fees", selector: (row: any) => row.paid_fees, width: "80px" },
    {
      name: "Photo",
      cell: (row: any) =>
        row.photo ? (
          <img
            src={row.photo}
            alt={row.name}
            width="60"
            height="70"
            className="object-cover rounded"
          />
        ) : (
          <div className="w-[60px] h-[70px] flex items-center justify-center bg-gray-200 text-gray-600 rounded">
            <FaRegUser size={30} />
          </div>
        ),
      // width: "130px",
    },
    // {
    //   name: "Action",
    //   width: "145px",
    //   cell: (row: any) => (
    //     <div className="flex flex-col md:flex-row gap-1 md:flex-nowrap flex-wrap md:gap-0.5 md:justify-center justify-center">
    //       <button
    //         onClick={() => openInstallmentModal(row)}
    //         className=" text-[#067d51] pr-2 py-1 rounded text-xl cursor-pointer"
    //       >
    //         <FaIndianRupeeSign />
    //       </button>
    //       <button
    //         onClick={() => {
    //           setSelectedFeesDetail(row);
    //           setShowAdmissionModal(true);
    //         }}
    //         className="text-blue-500 px-2 py-1 rounded text-xl cursor-pointer"
    //       >
    //         <FaRegEdit />
    //       </button>
    //       <button
    //         onClick={() => openStaffStudentModal(row)}
    //         className=" text-black  font-semibold rounded text-xl  cursor-pointer"
    //       >
    //         <FaRegEye />
    //       </button>
    //       <button
    //         onClick={() => openCancelStudentModal(row)}
    //         className=" text-red-500 px-2 font-semibold rounded text-xl  cursor-pointer"
    //       >
    //         <FaHand />
    //       </button>
    //     </div>
    //   ),
    // },
    {
      name: "Action",
      // width: "173px",
      cell: (row: any) => {
        if (activeTab === "On Hold") {
          return (
            <div className="flex justify-center">
              <button
                onClick={() => openCancelStudentModal(row)}
                className="text-red-500 px-2 font-semibold rounded text-xl cursor-pointer"
                title="Change status"
              >
                <FaHand />
              </button>
            </div>
          );
        }

        return (
          <div className="flex flex-row flex-wrap justify-center items-center gap-1 md:gap-0.5">
            <button
              onClick={() => openInstallmentModal(row)}
              className=" text-[#067d51] pr-2 py-1 rounded text-xl cursor-pointer"
              title="Installments"
            >
              <FaIndianRupeeSign />
            </button>
            <button
              onClick={() => {
                setSelectedFeesDetail(row);
                setShowAdmissionModal(true);
              }}
              className="text-blue-500 px-2 py-1 rounded text-xl cursor-pointer"
              title="Edit Admission"
            >
              <FaRegEdit />
            </button>
            <button
              onClick={() => openStaffStudentModal(row)}
              className=" text-black  font-semibold rounded text-xl  cursor-pointer"
              title="View"
            >
              <FaRegEye />
            </button>
            <button
              onClick={() => openCancelStudentModal(row)}
              className=" text-red-500 px-2 font-semibold rounded text-xl  cursor-pointer"
              title="Hold / Cancel"
            >
              <FaHand />
            </button>
          </div>
        );
      },
    },
  ];
  return (
    <>
      {/* <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
            <LuGraduationCap /> Student Management 
          </h1>
          {/* <p className="text-gray-600 px-5 mt-2 text-sm">
                  Fees due within the next 10 days.
                </p> */}
      {/* </div> */}
      <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex justify-center md:justify-start items-center gap-3">
            <FaIndianRupeeSign /> Student Management
          </h1>
          <p className="text-gray-600 px-5 mt-2 text-sm">
            Fees due within the next 10 days.
          </p>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>
        <div className="flex justify-center mb-4 w-full max-w-7xl mx-auto px-4">
          <SearchBarStudent
            filterName={filterName}
            setFilterName={setFilterName}
            filterEnrollNo={filterEnrollNo}
            setFilterEnrollNo={setFilterEnrollNo}
            filterMobile={filterMobile}
            setFilterMobile={setFilterMobile}
            filterCourse={filterCourse}
            setFilterCourse={setFilterCourse}
            filterBatch={filterBatch}
            setFilterBatch={setFilterBatch}
          />
        </div>

        <div className="flex flex-wrap bg-[#f7faff] rounded-xl mb-4 w-full max-w-7xl mx-auto shadow-sm px-4 gap-2">
          <button
            className={`flex-1 min-w-[120px] py-2 text-base sm:text-lg font-semibold rounded-lg transition cursor-pointer ${
              activeTab === "Active Student"
                ? "bg-white shadow text-black"
                : "bg-transparent text-gray-400"
            }`}
            onClick={() => setActiveTab("Active Student")}
            type="button"
          >
            Active Student
          </button>
          <button
            className={`flex-1 min-w-[120px] py-2 text-base sm:text-lg font-semibold rounded-lg transition cursor-pointer ${
              activeTab === "On Hold"
                ? "bg-white shadow text-black"
                : "bg-transparent text-gray-400"
            }`}
            onClick={() => setActiveTab("On Hold")}
            tabIndex={-1}
            type="button"
          >
            On Hold
          </button>
        </div>

        {/* <div className="max-w-full overflow-x-auto md:max-w-8xl"> */}
        {/* <div > */}
        {/* <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl"> */}
        {/* <div className="w-full max-w-full md:max-w-4xl lg:max-w-7xl mx-auto px-2">
  <div className="overflow-x-auto"> */}
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>
        {activeTab === "Active Student" && (
          <DataTable
            columns={columns}
            data={filteredStudents}
            highlightOnHover
            progressPending={loading}
            customStyles={customStyles}
            progressComponent={<LoadingSpinner />}
            pagination
            responsive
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
            // conditionalRowStyles={conditionalRowStyles}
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
        )}
        {/* </div>
</div> */}

        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>
        {activeTab === "On Hold" && (
          <DataTable
            columns={columns}
            data={filteredStudents}
            highlightOnHover
            progressPending={loading}
            customStyles={customStylesOnHold}
            progressComponent={<LoadingSpinner />}
            pagination
            responsive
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
            // conditionalRowStyles={conditionalRowStyles}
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
        )}
        {/* </div> */}
        {/* </div> */}
        {/* </div> */}
      </div>

      {/* {showFeesModal && selectedStudent && (
        <InstallmentModal
          isOpen={installmentModalOpen}
          onClose={() => setInstallmentModalOpen(false)}
          student={selectedStudentForInstallment}
          onPaymentSuccess={() => {
            fetchStudentsDetails(2, 1, 10, "");
            setInstallmentModalOpen(false);
            setSelectedStudentForInstallment(null);
          }}
        />
      )} */}

      {modalOpen && (
        <StaffStudentDetail
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          studentData={editAdmission}
        />
      )}
      {cancelmodalOpen && cancelAdmission && (
        <StudentOnHold
          isOpen={cancelmodalOpen}
          onClose={() => setCancelModalOpen(false)}
          studentId={Number(cancelAdmission.id)}
          initialStatus={cancelAdmission.status}
          onSubmit={handleCancelSubmit}
          studentName={selectedFeesDetail?.name}
        />
      )}

      {installmentModalOpen && (
        <InstallmentModal
          isOpen={installmentModalOpen}
          onClose={() => setInstallmentModalOpen(false)}
          student={selectedStudentForInstallment}
          onPaymentSuccess={(paidAmount?: number) => {
            fetchStudentsDetails(2, 1, 10, "");
            // setInstallmentModalOpen(false);
            // setSelectedStudentForInstallment(null);
            setSelectedStudentForInstallment((prev: any) => {
              if (!prev) return prev;
              // ensure paidAmount is defined and numeric
              const added = Number(paidAmount ?? 0);
              return {
                ...prev,
                paid_fees: Number(prev.paid_fees || 0) + added,
              };
            });
          }}
        />
      )}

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
          mode={selectedFeesDetail ? "update" : "create"}
        />
      )}
    </>
  );
};

export default StudentTab;

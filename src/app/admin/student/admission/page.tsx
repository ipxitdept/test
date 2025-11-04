"use client";
import { AdminAdmissionDetail } from "@/components/AdminAdmissionDetail";
import AdminAdmissionUpdate from "@/components/AdminAdmissionUpdate";
import CreateTestModal from "@/components/CreateTestModal";
import NotesTestModal from "@/components/NotesTestModal";
import { useAdminStore } from "@/store/useAdminStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { CiSquarePlus } from "react-icons/ci";
import { FaRegEye, FaRegEdit, FaUserAlt } from "react-icons/fa";
import { IoFolderOpenOutline } from "react-icons/io5";
import { MdOutlineDelete } from "react-icons/md";
import { TbUsers } from "react-icons/tb";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#0A400C",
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

const page = () => {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editAdmission, setEditAdmission] = useState<any | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
  const { admission, fetchAdmission, total, loading } = useAdminStore();
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailStudent, setDetailStudent] = useState<any | null>(null);
  // console.log(admission)
  const tableData = Array.isArray(admission)
    ? admission
    : admission?.data ?? [];

  useEffect(() => {
    document.title = `Admission | Admin`;
  }, []);

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // console.log(admission);
  const [showNotesModal, setShowNotesModal] = useState(false);
  function openDetailModal(row: any) {
    setDetailStudent(row);
    setDetailModalOpen(true);
  }

  useEffect(() => {
    fetchAdmission(page, perPage);
  }, [fetchAdmission, page, perPage]);
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      // width: "110px",
    },
    {
      name: "Enroll No.",
      selector: (row: any) => row.enrollment_no,
      sortable: true,
      // width: "150px",
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row: any) => row.email,
      sortable: true,
      // width: "250px",
    },
    {
      name: "Course",
      selector: (row: any) => row.course_name,
      sortable: true,
    },
    {
      name: "Batch",
      selector: (row: any) => row.batch_name,
      sortable: true,
      // width: "120px",
    },
    {
      name: "Branch",
      selector: (row: any) => row.branch_name,
      sortable: true,
      // width: "120px",
    },

    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex justify-end gap-7">
          <button
            onClick={() => {
              setEditAdmission(row);
              setModalOpen(true);
            }}
            className="text-blue-500 px-2 py-1 rounded text-xl cursor-pointer"
          >
            <FaRegEdit />
          </button>
          <button
            onClick={() => openDetailModal(row)}
            className=" text-black  font-semibold rounded text-xl  cursor-pointer"
          >
            <FaRegEye />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
  ];
  return (
    // <div className="flex flex-col items-center">
    //   <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto">
    //     <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
    //       <div className="px-4 text-center md:text-left flex-1">
    //         <h2 className="text-2xl font-bold tracking-normal">
    //           All Admissions
    //         </h2>
    //         <p className="text-gray-400">
    //           A complete list of all students admitted to the institution.
    //         </p>
    //       </div>
    //     </div>
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex justify-center md:justify-start items-center gap-3">
          <TbUsers /> All Admissions
        </h1>
         <p className="text-gray-600 mt-2 text-sm">
          A complete list of all students admitted to the institution.
        </p>
      </div>
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
        <DataTable
          columns={columns}
          data={tableData}
          // progressPending={loading}
          progressPending={loading && fetchAdmission.length === 0}
          highlightOnHover
          customStyles={customStyles}
          striped
          pagination
          progressComponent={<LoadingSpinner />}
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
          noDataComponent={
            <div className="text-center text-gray-500 py-6 text-lg">
              <div className="text-4xl flex justify-center items-center py-4">
                <FaUserAlt />
              </div>
              <h6>No admitted student found</h6>
              <p className="text-gray-400">
                Start by adding new student from staff panel
              </p>
            </div>
          }
        />
      </div>
      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
      <AdminAdmissionUpdate
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        admissionData={editAdmission}
      />{" "}
      <AdminAdmissionDetail
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        studentData={detailStudent}
      />
    </div>
  );
};

export default page;

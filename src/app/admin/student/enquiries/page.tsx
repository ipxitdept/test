"use client";
import AdminEnquiryUpdate from "@/components/AdminEnquiryUpdate";
import CreateTestModal from "@/components/CreateTestModal";
import NotesTestModal from "@/components/NotesTestModal";
import { useAdminStore } from "@/store/useAdminStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import { FaBookOpen, FaRegEdit, FaRegEye, FaUserAlt } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { FiEdit } from "react-icons/fi";
import { IoFolderOpenOutline } from "react-icons/io5";
import { MdOutlineDelete } from "react-icons/md";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#B03052",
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
  const [editEnquiry, setEditEnquiry] = useState<any | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
  const { enquiries, fetchEnquiries, total, loading } = useAdminStore();
  const tableData = Array.isArray(enquiries)
    ? enquiries
    : enquiries?.data ?? [];
  console.log(editEnquiry?.id);
  console.log(enquiries);
  const [showNotesModal, setShowNotesModal] = useState(false);

  useEffect(() => {
    document.title = `Enquiries | Admin`;
  }, []);

  const enquiryId = editEnquiry?.id;

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    fetchEnquiries(page, perPage);
  }, [fetchEnquiries, page, perPage, enquiries]);
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      width: "110px",
    },
    {
      name: "Student Name",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Mobile",
      selector: (row: any) => row.phone,
      sortable: true,
    },
    {
      name: "Course",
      selector: (row: any) => row.course_name,
      sortable: true,
    },
    {
      name: "Enquiry Date",
      selector: (row: any) => row.created_at.split(" ")[0],
      sortable: true,
    },
    // {
    //   name: "Status",
    //   selector: (row: any) => row.status,
    //   sortable: true,
    // },

    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex justify-end">
          <button
            onClick={() => {
              setEditEnquiry(row);
              setModalOpen(true);
            }}
            className="text-blue-500 px-2 py-1 rounded text-2xl cursor-pointer"
          >
            <FiEdit />
          </button>
          {/* <button
            onClick={() => openEnquiryModal(row)}
            className=" text-red-500  font-semibold rounded text-2xl  cursor-pointer"
          >
            <MdOutlineDelete />
          </button> */}
        </div>
      ),
      ignoreRowClick: true,
    },
  ];
  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl px-4 md:px-5 font-bold text-gray-800 drop-shadow flex gap-3 justify-center md:justify-start items-center">
          <IoFolderOpenOutline />
          All Enquiries
        </h1>
        <p className="text-gray-600 px-4 md:px-5 mt-1 md:mt-2 text-sm max-w-md mx-auto md:mx-0 text-center md:text-left">
          A complete list of all enquiries recorded in the system.
        </p>
      </div>
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
        <DataTable
          columns={columns}
          data={tableData}
          // progressPending={loading}
          progressPending={loading && fetchEnquiries.length === 0}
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
              <h6>No active enquiries found</h6>
              <p className="text-gray-400">
                Start by adding new enquiry from staff panel
              </p>
            </div>
          }
        />
        {/* </div> */}
      </div>
      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
      <AdminEnquiryUpdate
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        enquiryData={editEnquiry}
      />{" "}
    </div>
  );
};

export default page;

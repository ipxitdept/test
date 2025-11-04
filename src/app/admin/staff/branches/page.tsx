"use client";
import AdminBranchList from "@/components/AdminBranchList";
import CreateTestModal from "@/components/CreateTestModal";
import NotesTestModal from "@/components/NotesTestModal";
import { useAdminStore } from "@/store/useAdminStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import {
  FaLocationArrow,
  FaRegEdit,
  FaRegEye,
  FaUserAlt,
} from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#7C4585",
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
  const [editBranch, setEditBranch] = useState<any | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
  const { branches, fetchBranches, total, loading } = useAdminStore();
  //   console.log(branches);
  const [showNotesModal, setShowNotesModal] = useState(false);
  function openEnquiryModal(row: any) {
    // setSelectedNotes(row);
    router.push(`/teacher/notes/notesDetail/${row.id}`);
    // setShowNotesModal(true);
  }
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    document.title = `Branches | Admin`;
  }, []);

  useEffect(() => {
    fetchBranches(page, perPage);
  }, [fetchBranches, page, perPage]);

  const tableData = Array.isArray(branches) ? branches : branches?.data ?? [];

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      width: "150px",
    },
    {
      name: "Branch Name",
      selector: (row: any) => row.name,
      sortable: true,
    },

    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex justify-end gap-7">
          <button
            onClick={() => {
              setEditBranch(row);
              setModalOpen(true);
            }}
            className="text-blue-500 px-2 py-1 rounded text-xl cursor-pointer"
          >
            <FaRegEdit />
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
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 py-2 w-full px-4 sm:px-5">
          <div className="mb-4 md:mb-0 text-center md:text-left flex-1 max-w-full sm:max-w-md mx-auto md:mx-0">
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex justify-center md:justify-start items-center gap-3">
              <FaLocationArrow /> Branch Management
            </h1>
            <p className="text-gray-600 mt-2 text-sm max-w-full sm:max-w-md mx-auto md:mx-0">
              Add, update, or remove branches for your institution. These will
              be available in enquiry and admission forms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditBranch(null);
              setModalOpen(true);
            }}
            className="flex font-bold items-center px-4 py-2 bg-[#322f3a] rounded-sm text-white cursor-pointer transition"
          >
            <CiSquarePlus className="text-2xl font-extrabold mx-1" />
            Add Branch
          </button>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 mt-10 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            progressPending={loading && fetchBranches.length === 0}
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
                  <FaLocationArrow />
                </div>
                <h6>No active batch found</h6>
                <p className="text-gray-400">Start by adding new batch</p>
              </div>
            }
          />
        </div>
      </div>
      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
      <AdminBranchList
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        branchData={editBranch}
      />{" "}
    </div>
  );
};

export default page;

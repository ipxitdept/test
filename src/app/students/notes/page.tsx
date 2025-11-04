"use client";
import CreateTestModal from "@/components/CreateTestModal";
import NotesTestModal from "@/components/NotesTestModal";
import { useStudentStore } from "@/store/useStudentStore";
import {
  applicationDetail,
  TestDetail,
  useTeacherStore,
} from "@/store/useTeacherStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiEdit, CiSquarePlus } from "react-icons/ci";
import { FaEdit, FaRegEye, FaUserAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { IoBookOutline } from "react-icons/io5";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#6A0066",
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
  const [editNotes, setEditNotes] = useState<any | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const { notesList, loading, error, fetchNotesList, total } =
    useStudentStore();
  const tableData = Array.isArray(notesList) ? notesList : notesList?.data ?? [];
  // console.log(tests)
  const [showNotesModal, setShowNotesModal] = useState(false);
  function openEnquiryModal(row: any) {
    // setSelectedNotes(row);
    router.push(`/students/notes/notesDetail/${row.id}`);
    // setShowNotesModal(true);
  }
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
    useEffect(() => {
      document.title = `Notes || Student`;
    }, []);

  useEffect(() => {
    fetchNotesList();
  }, [fetchNotesList]);
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      width: "110px",
    },
    {
      name: "Topic",
      selector: (row: any) => row.topic,
      sortable: true,
    },
    {
      name: "Topic Name",
      selector: (row: any) => row.topic_name,
      sortable: true,
    },
    {
      name: "Teacher Name",
      selector: (row: any) => row.teacher_name,
      sortable: true,
    },
    // {
    //   name: "Status",
    //   selector: (row: any) => row.status,
    //   sortable: true,
    // },
    // {
    //   name: "Created At",
    //   selector: (row: any) => row.created_at,
    //   sortable: true,
    // },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex gap-7">
          {/* <button
            onClick={() => {
              console.log("Editing note data:", row);
              setEditNotes(row);
              setModalOpen(true);
            }}
            className="text-blue-500 text-2xl px-2 py-1 rounded cursor-pointer"
          >
            <FiEdit />
          </button> */}
          <button
            onClick={() => openEnquiryModal(row)}
            className="bg-transparent text-2xl text-black font-semibold rounded hover:bg-gray-300 hover:text-black cursor-pointer"
          >
            <FaRegEye />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
  ];
  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        {/* <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto"> */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
          <div className="px-4 mb-5 text-center md:text-left flex-1">
            <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
              <IoBookOutline /> Notes
            </h1>
            <p className="text-gray-600 px-5 mt-2 text-sm">
              View your notes here uploaded by your teacher.
            </p>
          </div>
          {/* <button
            type="button"
            onClick={() => {
              setEditNotes(null);
              setModalOpen(true);
            }}
            className="flex font-bold items-center px-4 py-2 bg-green-600 rounded-sm text-white cursor-pointer hover:bg-green-700 transition"
          >
            <CiSquarePlus className="text-2xl font-extrabold mx-1" />
            Add New Note
          </button> */}
        </div>
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            // progressPending={loading}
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
              loading ? (
                <LoadingSpinner />
              ) : (
                <div className="text-center text-gray-500 py-6 text-lg">
                  <div className="text-4xl flex justify-center items-center py-4">
                    <FaUserAlt />
                  </div>
                  <h6>No Notes created yet.</h6>
                  <p className="text-gray-400">
                    Only created notes will be visible here.
                  </p>
                </div>
              )
            }
          />
        </div>
      </div>
      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
      <NotesTestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        testData={editNotes}
      />{" "}
    </div>
  );
};

export default page;

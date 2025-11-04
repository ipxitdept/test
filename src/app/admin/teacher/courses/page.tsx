"use client";
import AdminCreateCourse from "@/components/AdminCreateCourse";
import CreateTestModal from "@/components/CreateTestModal";
import NotesTestModal from "@/components/NotesTestModal";
import { useAdminStore } from "@/store/useAdminStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { CiSquarePlus } from "react-icons/ci";
import { FaRegEdit, FaRegEye, FaUserAlt } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import { SiWikibooks } from "react-icons/si";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#B87C4C",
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
  const [addCourse, setAddCourse] = useState<any | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
  const { courses, fetchCourses, total, loading } = useAdminStore();
  // console.log(courses);
  const [showNotesModal, setShowNotesModal] = useState(false);
  function openEnquiryModal(row: any) {
    // setSelectedNotes(row);
    router.push(`/teacher/notes/notesDetail/${row.id}`);
    // setShowNotesModal(true);
  }
  const tableData = Array.isArray(courses) ? courses : courses?.data ?? [];
  useEffect(() => {
    document.title = `Courses | Admin`;
  }, []);

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    fetchCourses(page, perPage);
  }, [fetchCourses, page, perPage]);

  // console.log(fetchCourses);

  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      grow:0.2
      // width: "150px",
    },
    {
      name: "Topic",
      selector: (row: any) => row.title,
      sortable: true,
    },
    {
      name: "Course Fee",
      selector: (row: any) => row.course_fee,
      sortable: true,
    },
    {
      name: "Offer Fee",
      selector: (row: any) => row.offer_fee,
      sortable: true,
    },
    {
      name: "Duration",
      selector: (row: any) => row.duration,
      sortable: true,
    },
    {
      name: "Points",
      selector: (row: any) => row.point,
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex gap-7">
          <button
            onClick={() => {
              setAddCourse(row);
              setModalOpen(true);
            }}
            className="text-blue-500 px-2 py-1 rounded text-xl cursor-pointer"
          >
            <FaRegEdit />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
  ];
  return (
  <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-100 rounded-lg p-5 mb-6 gap-6">
      <div className="flex flex-col sm:flex-row gap-6 flex-1 min-w-0">
        <div>
          <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex items-center gap-3">
           <SiWikibooks /> Manage Courses
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Manage the courses or topics that can be taught.
          </p>
        </div>
      </div>
          <button
            type="button"
            onClick={() => {
              setAddCourse(null);
              setModalOpen(true);
            }}
            className="flex font-bold items-center px-4 py-2 bg-[#322f3a] rounded-sm text-white cursor-pointer transition"
          >
            <CiSquarePlus className="text-2xl font-extrabold mx-1" />
            Add Courses
          </button>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 mt-10 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            progressPending={loading && fetchCourses.length === 0}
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
                  <SiWikibooks />
                </div>
                <h6>No active course found</h6>
                <p className="text-gray-400">Start by adding new course</p>
              </div>
            }
          />
        </div>

      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
      <AdminCreateCourse
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        courseData={addCourse}
      />{" "}
    </div>
  );
};

export default page;

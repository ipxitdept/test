"use client";
import CreateQuestionModal from "@/components/CreateQuestionModal";
import CreateTestModal from "@/components/CreateTestModal";
import {
  applicationDetail,
  TestDetail,
  useTeacherStore,
} from "@/store/useTeacherStore";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import { FaUserAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdAccessTime } from "react-icons/md";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#31326F",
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
  const [modalOpen, setModalOpen] = useState(false);
  const [editTest, setEditTest] = useState<any | null>(null);
  const { tests, fetchTests, loading, error, total } = useTeacherStore();

  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [questionTestId, setQuestionTestId] = useState<number | null>(null);
  const tableData = Array.isArray(tests) ? tests : tests?.data ?? [];
  // console.log(tests)

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    fetchTests(page, perPage);
  }, [fetchTests, page, perPage]);
  useEffect(() => {
    document.title = `Tests | Teacher`;
  }, []);
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      // width: "110px",
    },
    {
      name: "Test Name",
      selector: (row: TestDetail) => row.application,
      sortable: true,
    },
    {
      name: "Test Level",
      selector: (row: TestDetail) => row.lavel,
      sortable: true,
    },
    // {
    //   name: "Duration (minutes)",
    //   selector: (row: TestDetail) => row.duration,
    //   sortable: true,
    // },
    {
      name: "Assign to Batches",
      selector: (row: TestDetail) => row.batch,
      sortable: true,
    },
    // {
    //   name: "Status",
    //   selector: (row: TestDetail) => row.status,
    //   sortable: true,
    // },
    {
      name: "Action",
      cell: (row: any) => (
        <div className="flex gap-2">
          {/* <button
            onClick={() => {
              setEditTest(row);
              setModalOpen(true);
            }}
            className=" text-blue-600 px-2 py-1 text-2xl rounded cursor-pointer"
          >
            <FiEdit />
          </button> */}
          <button
            onClick={() => {
              setQuestionTestId(row.id);
              setQuestionModalOpen(true);
            }}
            className="text-emerald-600 px-2 py-1 rounded text-2xl font-extrabold cursor-pointer"
          >
            <IoIosAddCircleOutline />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
    // {
    //   name: "Questions",
    //   cell: (row: TestDetail) => (
    //     <button
    //       onClick={() => {
    //         setQuestionTestId(row.id);
    //         setQuestionModalOpen(true);
    //       }}
    //       className="bg-emerald-600 text-white px-2 py-1 rounded hover:bg-emerald-700 cursor-pointer"
    //     >
    //       Add Questions
    //     </button>
    //   ),
    //   ignoreRowClick: true,
    // },
  ];
  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        {/* <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto"> */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
          <div className="px-4 text-center md:text-left flex-1">
            <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
              <MdAccessTime /> Test Management
            </h1>
            <p className="text-gray-600 px-5 mt-2 text-sm">
              Create, view, and manage tests for your students.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditTest(null);
              setModalOpen(true);
            }}
            className="flex font-bold items-center px-4 py-2 bg-green-600 rounded-sm text-white cursor-pointer hover:bg-green-700 transition"
          >
            <CiSquarePlus className="text-2xl font-extrabold mx-1" />
            Create Your Test
          </button>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 mt-10 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tests}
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
              <div className="text-center text-gray-500 py-6 text-lg">
                <div className="text-4xl flex justify-center items-center py-4">
                  <MdAccessTime />
                </div>
                <h6>No active test found</h6>
                <p className="text-gray-400">Start by adding new test</p>
              </div>
            }
          />
        </div>
      </div>

      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}

      <CreateTestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        testData={editTest}
      />
      <CreateQuestionModal
        isOpen={questionModalOpen}
        onClose={() => {
          setQuestionModalOpen(false);
          setQuestionTestId(null);
        }}
        testData={questionTestId ? { id: questionTestId } : undefined}
        stayOpenAfterCreate
      />
    </div>
  );
};

export default page;

"use client";
import CreateQuestionModal from "@/components/CreateQuestionModal";
import CreateSyllabusModal from "@/components/CreateSyllabusModal";
import CreateTestModal from "@/components/CreateTestModal";
import { useAdminStore } from "@/store/useAdminStore";
import {
  applicationDetail,
  TestDetail,
  useTeacherStore,
} from "@/store/useTeacherStore";
import React, { useEffect, useRef, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import { FaUserAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdAccessTime } from "react-icons/md";
import { toast } from "react-toastify";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#9A3F3F",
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
  const { syllabusList, fetchSyllabusList, loading, error, total } =
    useTeacherStore();
  const { fetchApplications, applications } = useAdminStore();
  const [progressWarnings, setProgressWarnings] = useState<string[]>([]);

  // console.log(applications);
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  // console.log(syllabusList);
  const [questionTestId, setQuestionTestId] = useState<number | null>(null);
  const tableData = Array.isArray(syllabusList)
    ? syllabusList
    : syllabusList?.data ?? [];

  const [syllabusLists, setSyllabusLists] = useState([]);

  const refreshData = async () => {
    const data = await fetchSyllabusList();
    setSyllabusLists(data);
  };

  // console.log(tests)

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    fetchSyllabusList(page, perPage);
    fetchApplications();
  }, [fetchSyllabusList, page, perPage, fetchApplications]);
  useEffect(() => {
    document.title = `Syllabus | Teacher`;
  }, []);
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      // width: "110px",
      grow: -2,
    },
    {
      name: "Batch",
      selector: (row: any) => row.batch_name,
      sortable: true,
      wrap:true
    },
    {
      name: "Application",
      selector: (row: any) => row.application_name,
      sortable: true,
      wrap:true
    },
    {
      name: "Branch",
      selector: (row: any) => row.branch_name,
      sortable: true,
    },
    {
      name: "Status",
      sortable: true,
      cell: (row: any) => {
        if (!row.start_date) return "N/A";

        const app = applications?.find(
          (app: any) => String(app.id) === String(row.application_id)
        );
        // console.log(app)
        if (!app || !app.duration) return "N/A";

        const msPerHour = 1000 * 60 * 60;
        const startDate = new Date(row.start_date);
        const durationHours = Number(app.duration);
        const totalDurationMs = durationHours * msPerHour;

        const endDate = new Date(startDate.getTime() + totalDurationMs);
        const now = new Date();

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()))
          return "Invalid Date";

        if (now < startDate) return "0%";

        const timeCompleted = now.getTime() - startDate.getTime();

        const cappedElapsedMs = Math.min(timeCompleted, totalDurationMs);

        const percentCompleted = (cappedElapsedMs / totalDurationMs) * 100;
        return `${percentCompleted.toFixed(2)}%`;
      },
    },

    // {
    //   name: "Status",
    //   selector: (row: any) => row.status,
    //   sortable: true,
    // },
    {
      name: "Action",
      cell: (row: any) => (
        <button
          onClick={() => {
            setEditTest(row);
            setModalOpen(true);
          }}
          className=" text-blue-600 px-2 py-1 text-2xl rounded cursor-pointer"
        >
          <FiEdit />
        </button>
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

  useEffect(() => {
  const newWarnings: string[] = [];

  if (!loading && Array.isArray(syllabusList)) {
    const latestByBatch = new Map();
    syllabusList?.forEach((row: any) => {
      if (!row.start_date) return;
      const key = row.assign_batch_id;
      if (
        !latestByBatch.has(key) ||
        new Date(latestByBatch.get(key).start_date) < new Date(row.start_date)
      ) {
        latestByBatch.set(key, row);
      }
    });
    console.log(latestByBatch)
    latestByBatch.forEach((row: any) => {
      const app = applications?.find(
        (app: any) => String(app.id) === String(row.application_id)
      );
      if (!app?.duration) return;

      const msPerHour = 1000 * 60 * 60;
      const startDate = new Date(row.start_date);
      const durationHours = Number(app.duration);
      const totalDurationMs = durationHours * msPerHour;

      const now = new Date();
      const elapsedMs = now.getTime() - startDate.getTime();
      const cappedElapsedMs = Math.min(elapsedMs, totalDurationMs);
      const percentCompleted = (cappedElapsedMs / totalDurationMs) * 100;

      if (percentCompleted >= 100) {
        newWarnings.push(
          `"${row.batch_name}" syllabus is ${percentCompleted.toFixed(
            1
          )}% complete. Time to create a new one!`
        );
      }
    });

    setProgressWarnings(newWarnings);
  }
}, [syllabusList, applications, loading]);


  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl  mx-auto">
      <div className="mb-8">
        {/* <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto"> */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
          <div className="px-4 text-center md:text-left flex-1">
            <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
              <MdAccessTime /> Syllabus & Progress Tracker
            </h1>
            <p className="text-gray-600 px-5 mt-2 text-sm">
              Update the syllabus status for your assigned batches.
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
            Create Your Syllabus
          </button>
        </div>
        {progressWarnings.length > 0 && (
          <div className="mb-6 mt-5 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded shadow">
            <ul className="list-disc list-inside space-y-1">
              {progressWarnings.map((msg, index) => (
                <li key={index}>{msg}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-l-1 border-r-1 border-b-1 mt-10 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            progressPending={loading}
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
                <h6>No active syllabus found</h6>
                <p className="text-gray-400">Start by adding new syllabus</p>
              </div>
            }
          />
        </div>
      </div>

      {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}

      <CreateSyllabusModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        testData={editTest}
        onSuccess={refreshData}
      />
      {/* <CreateQuestionModal
        isOpen={questionModalOpen}
        onClose={() => {
          setQuestionModalOpen(false);
          setQuestionTestId(null);
        }}
        testData={questionTestId ? { id: questionTestId } : undefined}
        stayOpenAfterCreate
      /> */}
    </div>
  );
};

export default page;

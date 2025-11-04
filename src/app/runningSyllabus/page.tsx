"use client";
import { useEnquiryStore } from "@/store/useEnquiryStore";
// import { dummyFeeData, FeesData, StudentData } from "@/utils/dummyStudentData";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaUserAlt } from "react-icons/fa";
import { FaBookOpenReader } from "react-icons/fa6";
import { GoBook } from "react-icons/go";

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
      // backgroundColor: '#FEFAE0',
      minHeight: "50px",
    },
  },
};

const runningSyllabus = () => {
  const { fetchSyllabusList, syllabusList, total, loading } = useEnquiryStore();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    document.title = `Syllabus`;
  }, []);

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  useEffect(() => {
    fetchSyllabusList(page, perPage);
  }, [fetchSyllabusList, page, perPage]);
  // console.log(syllabusList);
  const columns = [
    {
      name: "Serial No.",
      wrap: true,
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      // width: "110px",
    },
    {
      name: "Batch Name",
      wrap: true,
      selector: (row: any) => row.batch_name,
      sortable: true,
    },
    {
      name: "Application",
      wrap: true,
      selector: (row: any) => row.application_name,
      sortable: true,
    },
    {
      name: "Teacher",
      wrap: true,
      selector: (row: any) => row.teacher_name,
      sortable: true,
    },
    {
      name: "Branch Name",
      wrap: true,
      selector: (row: any) => row.branch_name,
    },
    {
      name: "Start Date",
      wrap: true,
      selector: (row: any) => row.start_date.split(" ")[0],
    },
    // {
    //   name: "Completion %",
    //   wrap: true,
    //   selector: (row: any) => row.is_completed,
    // },
  ];
  return (
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
          <GoBook /> Syllabus Status
        </h1>
        <p className="text-gray-600 px-5 mt-2 text-sm">
          Running Syllabus and it's status.
        </p>
      </div>
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
        <DataTable
          columns={columns}
          data={Array.isArray(syllabusList) ? syllabusList : []}
          highlightOnHover
          customStyles={customStyles}
          responsive
          pagination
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
                <h6>No syllabus found</h6>
                <p className="text-gray-400">
                  Only upcoming syllabus will be visible here
                </p>
              </div>
            )
          }
        />
      </div>
    </div>
  );
};

export default runningSyllabus;

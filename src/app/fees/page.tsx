"use client";
import StaffStudentDetail from "@/components/StaffStudentDetail";
import { useEnquiryStore } from "@/store/useEnquiryStore";
// import { dummyFeeData, FeesData, StudentData } from "@/utils/dummyStudentData";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { BsTextParagraph } from "react-icons/bs";
import { FaRegEye, FaUserAlt } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#AE75DA",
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
const Fees = () => {
  const { fetchFeeList, feeList, total, loading } = useEnquiryStore();


  // useEffect(() => {
  //   fetchFeeList(1)
  // }, [fetchFeeList]);
  // const enquiryStatus = 1;
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editAdmission, setEditAdmission] = useState<any | null>(null);

  const openStaffStudentModal = (student: any) => {
    // console.log("StudentTab selected student:", student);
    setEditAdmission(student);
    setModalOpen(true);
  };
  useEffect(() => {
    document.title = `Fees`;
  }, []);
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );

  useEffect(() => {
    fetchFeeList(page, perPage);
  }, [page, perPage, fetchFeeList]);
  // console.log(feeList)
  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      wrap:true,
      // width: "110px",
      grow:-2
    },
    {
      name: "Enroll No.",
      selector: (row: any) => row.enrollment_no,
      sortable: true,
      wrap:true,
      // width: "150px",
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
      wrap:true,
      // width: "180px",
    },
    {
      name: "Mobile",
      selector: (row: any) => row.phone,
      // sortable: true,
      wrap:true,
      // width: "180px",
    },
    // {
    //   name: "Email",
    //   selector: (row: any) => row.email,
    //   sortable: true,
    //   width: "200px",
    // },
    {
      name: "Course",
      selector: (row: any) => row.course_name,
      sortable: true,
      wrap:true,
      // width: "200px",
    },
    {
      name: "Next Due Date",
      selector: (row: any) => row.installment_date.split(" ")[0],
      wrap:true,
      // width: "150px",
    },
    // { name: "Total Fee", selector: (row: any) => row.total_fees },
    { name: "Paid Fee", wrap:true, selector: (row: any) => row.paid_fees },
    {
      name: "Action",
      cell: (row: any) => (
        <div className="flex flex-col md:flex-row gap-1 md:flex-nowrap flex-wrap md:gap-0.5 md:justify-center justify-center">
          <button
            onClick={() => openStaffStudentModal(row)}
            className=" text-black  font-semibold rounded text-xl  cursor-pointer"
          >
            <FaRegEye />
          </button>
        </div>
      ),
    },
  ];
  return (
    <>
      <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
            <FaIndianRupeeSign /> Upcoming Installment
          </h1>
          <p className="text-gray-600 px-5 mt-2 text-sm">
            Fees due within the next 10 days.
          </p>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>

        <DataTable
          columns={columns}
          data={feeList}
          progressPending={loading && fetchFeeList.length === 0}
          highlightOnHover
          customStyles={customStyles}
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
                <h6>No Student Data found</h6>
                <p className="text-gray-400">
                  Only upcoming installment will be visible here
                </p>
              </div>
            )
          }
        />
      </div>
      {modalOpen && (
        <StaffStudentDetail
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          studentData={editAdmission}
          hideEnquiryBy={true}
        />
      )}
    </>
  );
};

export default Fees;

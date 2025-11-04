import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaRegEye, FaUserAlt } from "react-icons/fa";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { CiPhone } from "react-icons/ci";
import StaffStudentDetail from "./StaffStudentDetail";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#067e52",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
    },
  },
  cells: { style: { fontSize: "14px", padding: "10px" } },
  rows: { style: { minHeight: "50px" } },
};

const Converted = ({
  setActiveTab,
}: {
  setActiveTab: (tab: number) => void;
}) => {
  const { enquiries, fetchEnquiries, loading, total } = useEnquiryStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editAdmission, setEditAdmission] = useState<any | null>(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const openStaffStudentModal = (row: any) => {
    // console.log("StudentTab selected student:", row);
    setEditAdmission(row);
    setModalOpen(true);
  };
  // console.log(enquiries)

  const enquiryStatus = 2;

  useEffect(() => {
    fetchEnquiries(enquiryStatus, page, perPage);
  }, [enquiryStatus, page, perPage, fetchEnquiries]);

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
      // width: "110px",
    },
    {
      name: "Enroll No.",
      // width: "210px",
      selector: (row: any) => row.enrollment_no,
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
      // width: "150px"
    },
    {
      name: "Email",
      selector: (row: any) => row.email,
      // width: "280px"
    },
    {
      name: "Mobile",
      selector: (row: any) => row.phone,
      // width: "180px",
      cell: (row: any) => (
        <span className="flex items-center gap-1">
          <CiPhone className="text-xl text-black font-semibold" />
          {row.phone}
        </span>
      ),
    },
    { name: "Course", selector: (row: any) => row.course_name },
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
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl">
        <DataTable
          columns={columns}
          data={enquiries}
          progressPending={loading}
          progressComponent={<LoadingSpinner />}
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
            <div className="text-center text-gray-500 py-6 text-lg">
              <div className="text-4xl flex justify-center items-center py-4">
                <FaUserAlt />
              </div>
              <h6>No active enquiries found</h6>
              <p className="text-gray-400">Start by adding new enquiry</p>
            </div>
          }
        />
      </div>
      {modalOpen && (
        <StaffStudentDetail
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          studentData={editAdmission}
        />
      )}
    </>
  );
};

export default Converted;

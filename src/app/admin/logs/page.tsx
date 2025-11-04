"use client";
import CreateIPAddress from "@/components/CreateIPAddress";
import { useAdminStore } from "@/store/useAdminStore";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { CiSquarePlus } from "react-icons/ci";
import { FaUserAlt } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { GrPersonalComputer } from "react-icons/gr";
import { MdDeleteOutline } from "react-icons/md";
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
      minHeight: "50px",
    },
  },
};

const Logs = () => {
  const { fetchLogs, logs, total, loading } = useAdminStore();
  // console.log(logs)
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [addUser, setAddUser] = useState<any | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // State for delete confirmation popup
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  const tableData = Array.isArray(logs) ? logs : logs?.data ?? [];
  useEffect(() => {
    document.title = `Logs | Admin`;
  }, []);

  useEffect(() => {
    fetchLogs(page, perPage);
  }, [fetchLogs, page, perPage]);

  // console.log(logs);

  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setPendingDeleteId(null);
  };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );

  // const confirmDelete = async () => {
  //   if (pendingDeleteId === null) return;
  //   setDeleteLoading(true);
  //   const success = await deleteIPAddress(pendingDeleteId);
  //   setDeleteLoading(false);
  //   if (success) {
  //     toast.success("IP Address deleted successfully");
  //     fetchIPAddress();
  //   } else {
  //     toast.error("Failed to delete IP Address");
  //   }
  //   setIsDeleteModalOpen(false);
  //   setPendingDeleteId(null);
  // };

  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
      grow:-2,
      // width:"110px"
    },
    {
      name: "Enroll No.",
      selector: (row: any) => row.enrollment_no,
      sortable: true,
      wrap:true,
    },
    {
      name: "Student Name",
      selector: (row: any) => row.name,
      sortable: true,
      wrap:true,
    },
    {
      name: "Phone No.",
      selector: (row: any) => row.phone,
      sortable: true,
      wrap:true,
    },
    {
      name: "Staff Name",
      selector: (row: any) => row.staff_name,
      sortable: true,
      wrap:true,
    },
    {
      name: "Actions",
      selector: (row: any) => row.action,
      sortable: true,
      wrap:true,
    },
    {
      name: "Role",
      selector: (row: any) => row.role_name,
      sortable: true,
      wrap:true,
      // width:"90px"
    },
    {
      name: "Created",
      selector: (row: any) => row.created_at,
      wrap:true,
      sortable: true,
    },
    //   name: "Action",
    //   cell: (row: any) => (
    //     <div className="flex flex-col md:flex-row gap-1 md:flex-nowrap flex-wrap md:gap-0.5 md:justify-center justify-center">
    //       <button
    //         onClick={() => openDeleteModal(row.id)}
    //         className="text-red-500 px-2 py-1 rounded text-xl cursor-pointer"
    //         title="Delete"
    //       >
    //         <MdDeleteOutline />
    //       </button>
    //     </div>
    //   ),
    // },
  ];

  return (
    <>
      <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-100 rounded-lg p-5 mb-6 gap-6">
          <div className="flex flex-col sm:flex-row gap-6 flex-1 min-w-0">
            <div>
              <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex items-center gap-3">
                <GrPersonalComputer />
                View Logs
              </h1>
              <p className="text-gray-600 mt-2 text-sm">
                All logs are visible here
              </p>
            </div>
          </div>
        </div>

        {/* <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div> */}
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            progressPending={loading && tableData.length === 0}
            progressComponent={<LoadingSpinner />}
            highlightOnHover
            customStyles={customStyles}
            pagination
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
                  <h6>No Data found</h6>
                  <p className="text-gray-400">
                    Only logs will be visible here.
                  </p>
                </div>
              )
            }
          />
        </div>
      </div>
    </>
  );
};

export default Logs;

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
      backgroundColor: "#5D2F77",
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

const IP = () => {
  const { fetchIPAddress, iplist, total, loading, deleteIPAddress } =
    useAdminStore();

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [addUser, setAddUser] = useState<any | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // State for delete confirmation popup
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  const tableData = Array.isArray(iplist) ? iplist : iplist?.data ?? [];
  useEffect(() => {
    document.title = `IP | Admin`;
  }, []);

  useEffect(() => {
    fetchIPAddress();
  }, [fetchIPAddress]);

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

  const confirmDelete = async () => {
    if (pendingDeleteId === null) return;
    setDeleteLoading(true);
    const success = await deleteIPAddress(pendingDeleteId);
    setDeleteLoading(false);
    if (success) {
      toast.success("IP Address deleted successfully");
      fetchIPAddress();
    } else {
      toast.error("Failed to delete IP Address");
    }
    setIsDeleteModalOpen(false);
    setPendingDeleteId(null);
  };

  const columns = [
    {
      name: "Serial No.",
      selector: (row: any, index: any) => index + 1,
      sortable: false,
    },
    {
      name: "Allowed IP Address",
      selector: (row: any) => row.ip,
      sortable: true,
    },
    {
      name: "Created At",
      selector: (row: any) => row.created_at,
      sortable: true,
    },
    {
      name: "Action",
      cell: (row: any) => (
        <div className="flex flex-col md:flex-row gap-1 md:flex-nowrap flex-wrap md:gap-0.5 md:justify-center justify-center">
          <button
            onClick={() => openDeleteModal(row.id)}
            className="text-red-500 px-2 py-1 rounded text-xl cursor-pointer"
            title="Delete"
          >
            <MdDeleteOutline />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
            <div className="px-4 mb-5 text-center md:text-left flex-1">
              <h1 className="text-xl sm:text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3">
                <GrPersonalComputer /> Manage IP Address
              </h1>
              <p className="text-gray-600 px-5 mt-2 text-sm">
                To find IP address <b className="text-black">OPEN</b> Command
                Prompt --{">"} TYPE{" "}
                <b className="text-black">curl https://api.ipify.org</b> and
                PRESS Enter.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAddUser(null);
                setModalOpen(true);
              }}
              className="flex font-bold items-center px-4 py-2 bg-[#322f3a] rounded-sm text-white cursor-pointer transition"
            >
              <CiSquarePlus className="text-2xl font-extrabold mx-1" />
              Add IP Address
            </button>
          </div>
        </div>
        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>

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
                  Only allowed ip address will be visible here.
                </p>
              </div>
            )
          }
        />
      </div>

      {modalOpen && (
        <CreateIPAddress
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          IPData={addUser}
        />
      )}

      {/* Inline Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Confirm Delete
            </h2>
            <p className="mb-6 text-gray-600">
              Are you sure you want to delete this IP address?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 cursor-pointer rounded border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 cursor-pointer rounded bg-red-600 text-white hover:bg-red-700"
                disabled={deleteLoading}
              >
                {deleteLoading ? " Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default IP;

  "use client";
  import AdminUserDetail from "@/components/AdminUserDetail";
  import AdminUserUpdate from "@/components/AdminUserUpdate";
  import CreateTestModal from "@/components/CreateTestModal";
  import NotesTestModal from "@/components/NotesTestModal";
  import { useAdminStore } from "@/store/useAdminStore";
  import { useRouter } from "next/navigation";
  import React, { useEffect, useState } from "react";
  import DataTable from "react-data-table-component";
  import { AiOutlineUserAdd, AiOutlineUsergroupAdd } from "react-icons/ai";
  import { CiSquarePlus } from "react-icons/ci";
  import { FaRegEye, FaRegEdit, FaUserAlt } from "react-icons/fa";
  import { FaUserPen } from "react-icons/fa6";
  import { MdOutlineDelete } from "react-icons/md";

  const customStyles = {
    headCells: {
      style: {
        backgroundColor: "#10828C",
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
    const [modalOpens, setModalOpens] = useState(false);
    const [addUser, setAddUser] = useState<any | null>(null);
    const [selectedNotes, setSelectedNotes] = useState<any | null>(null);
    const { user, fetchUser, total, loading,fetchAssignTestList,assignTest } = useAdminStore();
    // console.log(user);
    const [showNotesModal, setShowNotesModal] = useState(false);
    function openEnquiryModal(row: any) {
      // setSelectedNotes(row);
      router.push(`/teacher/notes/notesDetail/${row.id}`);
      // setShowNotesModal(true);
    }
    const tableData = Array.isArray(user) ? user : user?.data ?? [];
    useEffect(() => {
      document.title = `Users | Admin`;
    }, []);

    const LoadingSpinner = () => (
      <div className="flex justify-center items-center py-10">
        <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
      </div>
    );
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    const roleMap: Record<string | number, string> = {
      1: "Teacher",
      2: "Staff",
      3: "Student",
      4: "Admin",
    };

    useEffect(() => {
      fetchUser(page, perPage);
    }, [fetchUser, page, perPage]);
    const columns = [
      {
        name: "Serial No.",
        selector: (row: any, index: any) => index + 1,
        sortable: false,
        // width: "150px",
      },
      {
        name: "Name",
        selector: (row: any) => row.name,
        sortable: true,
      },
      {
        name: "Email",
        selector: (row: any) => row.email,
        sortable: true,
         grow: 2,
        // width: "250px",
      },
      {
        name: "Role",
        selector: (row: any) => roleMap[row.role] || "Unknown",
        sortable: true,
        grow: 1,
      },
      // {
      //   name: "Assigned Batches",
      //   selector: (row: any) => row.batches && row.batches.length > 0
      //   ? row.batches.map((b: any) => b.batch).join(", ")
      //   : "No batch assigned",
      //   sortable: true,
      // },
      // {
      //   name: "Assigned Batches",
      //   sortable: true,
      //   cell: (row: any) => {
      //     const batchNames =
      //       row.batches && row.batches.length > 0
      //         ? row.batches.map(
      //             (b: any) =>
      //               `${b.batch} (${b.branch_name || "N/A"}) (${
      //                 b.created_at.split(" ")[0]
      //               }),   `
      //           )
      //         : "No batch assigned";
      //     return (
      //       <div
      //         style={{
      //           maxWidth: 300,
      //           maxHeight: 60,
      //           overflowY: "auto",
      //           whiteSpace: "normal",
      //           wordBreak: "break-word",
      //           fontSize: "14px",
      //         }}
      //         title={batchNames}
      //       >
      //         {batchNames}
      //       </div>
      //     );
      //   },
      // },

      {
        name: "Assigned Batches",
        sortable: true,
        cell: (row: any) => {
          const roleName = roleMap[row.role] || "Unknown";

          let batchNames = "No batch assigned";

          if (roleName === "Teacher") {
            // Show teacher-specific batch data
            if (row.batches && row.batches.length > 0) {
              batchNames = row.batches
                .map(
                  (b: any) =>
                    `${b.batch} (${b.branch_name || "N/A"}) (${
                      b.created_at.split(" ")[0]
                    })`
                )
                .join(", ");
            }
          } else if (roleName === "Staff" || roleName === "Admin") {
            // Show staff/admin-specific batch data
            if (row.staff_batches && row.staff_batches.length > 0) {
              batchNames = row.staff_batches
                .map(
                  (b: any) =>
                    `${b.batch} (${b.branch_name || "N/A"}) (${
                      b.created_at.split(" ")[0]
                    })`
                )
                .join(", ");
            }
          }

          return (
            <div
              style={{
                // maxWidth: 300,
                maxHeight: 60,
                overflowY: "auto",
                whiteSpace: "normal",
                wordBreak: "break-word",
                fontSize: "14px",
              }}
              title={batchNames}
            >
              {batchNames}
            </div>
          );
        },
      },

      {
        name: "Actions",
        cell: (row: any) => (
          <div className="flex justify-end gap-7">
            <button
              onClick={() => {
                setAddUser(row);
                setModalOpen(true);
              }}
              className="text-blue-500 px-2 py-1 rounded text-2xl cursor-pointer"
            >
              <FaRegEdit />
            </button>
            <button
              onClick={() => {
                setAddUser(row);
                setModalOpens(true);
              }}
              className="text-red-800 px-2 py-1 rounded text-2xl cursor-pointer"
            >
              <AiOutlineUserAdd />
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
            <AiOutlineUsergroupAdd />
            User Management
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Add, edit, or remove users from the system.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => { setAddUser(null); setModalOpen(true); }}
        className="inline-flex justify-center items-center px-4 py-2 bg-[#322f3a] rounded-sm text-white font-bold"
      >
        <CiSquarePlus className="text-2xl font-extrabold mx-1" />
        Add User
      </button>
    </div>

        <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl ">
          <DataTable
            columns={columns}
            data={tableData}
            progressPending={loading && fetchUser.length === 0}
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
                  <FaUserAlt />
                </div>
                <h6>No active user found</h6>
                <p className="text-gray-400">Start by adding new user</p>
              </div>
            }
          />

          {/* </div> */}
          {/* <div className="my-32 text-gray-300">No tests created yet.</div> */}
        </div>
        <AdminUserDetail
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          userData={addUser}
        />
        <AdminUserUpdate
          isOpen={modalOpens}
          onClose={() => setModalOpens(false)}
          userData={addUser}
        />
      </div>
    );
  };

  export default page;

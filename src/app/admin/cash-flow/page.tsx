"use client";
import { useAdminStore } from "@/store/useAdminStore";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaRegEdit, FaRupeeSign, FaUserAlt } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { TbUsers } from "react-icons/tb";

const customStyles = {
  headCells: {
    style: {
      backgroundColor: "#4D2D8C",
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
  const { payments, fetchPaymentList, fetchUser, user, total, loading } =
    useAdminStore();
  const [timeFilter, setTimeFilter] = useState("all");
  const [staffFilter, setStaffFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  useEffect(() => {
    document.title = `Cash-Flow | Admin`;
  }, []);
  useEffect(() => {
    fetchPaymentList(page, perPage, timeFilter, staffFilter || "all");
    fetchUser();
  }, [fetchPaymentList, fetchUser, timeFilter, staffFilter, page, perPage]);
  // console.log(payments)
  // console.log(user);

  const columns = [
    {
      name: "Date & Time",
      selector: (row: any) => row.created_at,
      sortable: true,
    },
    {
      name: "Student",
      selector: (row: any) => row.student_name,
      sortable: true,
    },
    {
      name: "Amount(Rs)",
      selector: (row: any) => row.amount,
      sortable: true,
    },
    {
      name: "Recived By",
      selector: (row: any) => row.staff_name,
      sortable: true,
    },
    // {
    //   name: "Actions",
    //   cell: (row: any) => (
    //     <div className="flex justify-end gap-7">
    //       <button
    //         // onClick={() => {
    //         //   setAddUser(row);
    //         //   setModalOpen(true);
    //         // }}
    //         className="text-blue-500 px-2 py-1 rounded text-2xl cursor-pointer"
    //       >
    //         <FaRegEdit />
    //       </button>
    //     </div>
    //   ),
    //   ignoreRowClick: true,
    // },
  ];
  // const filters = {
  //   time: "Today",
  //   staff: "Admin",
  //   total: 0,
  // };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );

  return (
    // <div className="flex flex-col items-center">
    // <div className="bg-white w-full px-4 sm:px-7 max-w-7xl mx-auto">
    <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl sm:text-3xl font-bold text-gray-800 drop-shadow flex justify-center md:justify-start items-center gap-3">
          <FaIndianRupeeSign /> Cash Flow Records
        </h1>
        <p className="text-gray-600 px-5 mt-2 text-sm">
          A log of all amounts received for admissions and installments.
        </p>
      </div>
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl "></div>
      <div className="flex mt-6 flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-100 rounded-lg p-5 mb-3">
        <div className="flex flex-col sm:flex-row gap-6 flex-1">
          <div>
            <label className="block text-sm mb-1 text-gray-500">
              Filter by Time
            </label>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="border rounded p-2 w-full min-w-[200px]"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-500">
              Filter by Staff
            </label>
            <select
              value={staffFilter}
              onChange={(e) => setStaffFilter(e.target.value)}
              className="border rounded p-2 w-full min-w-[200px]"
            >
              <option value="all">All Staff</option>
              {user
                .filter((b: any) => {
                  // console.log(b)
                  return b.role === 2 || b.role === "2";
                })
                .map((b: any) => {
                  // console.log(b);
                  return (
                    <option key={b.id} value={String(b.id)}>
                      {b.name}
                    </option>
                  );
                })}
            </select>
          </div>
        </div>
        {/* <div className="flex justify-between items-center mt-4 sm:mt-0 sm:block min-w-[156px]">
            <span className="text-gray-500 text-base sm:text-right block">
              Total Received
            </span>
            <span className="text-green-700 text-2xl font-bold leading-none">
              ₹{}
            </span>
          </div> */}
      </div>

      <DataTable
        columns={columns}
        data={payments}
        //  data={filteredPayments}
        // progressPending={loading}
        highlightOnHover
        customStyles={customStyles}
        striped
        responsive
        progressPending={loading}
        progressComponent={<LoadingSpinner />}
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
              <h6>No Transaction Detail found</h6>
              {/* <p className="text-gray-400">
                  No Transaction Data Found 
                </p> */}
            </div>
          )
        }
      />
      {/* </div> */}
      {/* <AdminUserDetail
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        userData={addUser}
      />{" "} */}
    </div>
  );
};

export default page;

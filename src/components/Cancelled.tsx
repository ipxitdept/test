import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { FaUserAlt } from "react-icons/fa";
import { FaHand } from "react-icons/fa6";
import StudentOnHold from "./StudentOnHold";
import { toast } from "react-toastify";
import CancelStudentReturn from "./CancelStudentReturn";

const customStyles = {
  headCells: {
    style: {
      // backgroundColor: '#067e52',
      backgroundColor: "#E62727",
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
      minHeight: "50px", // Row height
    },
  },
};
interface CancelledProps {
  enquiryStatus: number;
  page: number;
  perPage: number;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setActiveTab: (tab: number) => void;
}
const Cancelled: React.FC<CancelledProps> = ({
  enquiryStatus,
  page,
  perPage,
  setPage,
  setPerPage,
  setActiveTab,
}) => {
  const { enquiries, fetchEnquiries, loading, total, onHold,fetchStudentsDetails } = useEnquiryStore();
  // const { enquiries, fetchEnquiries, loading, total } = useEnquiryStore();
    const [cancelAdmission, setCancelAdmission] = useState<any | null>(null);
    const [cancelmodalOpen, setCancelModalOpen] = useState(false);
      const [selectedFeesDetail, setSelectedFeesDetail] = useState<any | null>(
        null
      );
  

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
    </div>
  );
  // const enquiryStatus = 3;
  // const [page, setPage] = useState(1);
  // const [perPage, setPerPage] = useState(10);

    const openCancelStudentModal = (student: any) => {
    // console.log("openCancelStudentModal student:", student);
    setCancelAdmission(student);
    setCancelModalOpen(true);
  };

  useEffect(() => {
    fetchEnquiries(enquiryStatus, page, perPage);
  }, [enquiryStatus, page, perPage, fetchEnquiries]);

    const handleCancelSubmit = async (data: {
      student_id: number;
      status: number;
    }) => {
      try {
        await onHold(data);
        toast.success("Status updated successfully");
        setCancelModalOpen(false);
        fetchEnquiries(1,1,10);
        setActiveTab(1);
        // fetchStudentsDetails(enquiryStatus, page, perPage);
      } catch (error) {
        toast.error("Failed to update status");
      }
    };

  return (
    <>
      <div className="border-l-1 border-r-1 border-b-1 border-[#e7e7e7] rounded-2xl shadow-2xl">
        <DataTable
          columns={[
            {
              name: "Serial No.",
              selector: (row: any, index: any) => index + 1,
              sortable: false,
              // width: "120px",
            },
            { name: "Name", 
              selector: (row: any) => row.name,
              // width: "200px", 
            },
            
            { name: "Phone", 
              selector: (row: any) => row.phone, 
              // width: "120px", 
            },
            { name: "Course", 
              selector: (row: any) => row.course_name, 
              // width: "170px", 
            },
            { name: "Course", 
              selector: (row: any) => row.branch_name,
              //  width: "170px", 
              },
            {
              name: "Reason",
              cell: (row: any) => (
                <div className="max-h-16 overflow-auto whitespace-pre-wrap break-words">
                  {row.cancel_reason}
                </div>
              ),
             
            },
            {
              name: "Action",
              // width: "173x",
              cell: (row: any) => {
               
                  return (
                    <div className="flex justify-center">
                      <button
                        onClick={() => openCancelStudentModal(row)}
                        className="text-red-500 px-2 font-semibold rounded text-xl cursor-pointer"
                        title="Change status"
                      >
                        <FaHand/>
                      </button>
                    </div>
                  );
                }
          },
            
          ]}
          data={enquiries}
          progressPending={loading}
          highlightOnHover
          customStyles={customStyles}
          progressComponent={<LoadingSpinner />}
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
      {cancelmodalOpen && cancelAdmission && (
        <CancelStudentReturn
          isOpen={cancelmodalOpen}
          onClose={() => setCancelModalOpen(false)}
          studentId={Number(cancelAdmission.id)}
           initialStatus={cancelAdmission.status}
          onSubmit={handleCancelSubmit}
          studentName={selectedFeesDetail?.name}

        />
      )}
    </>
  );
};

export default Cancelled;

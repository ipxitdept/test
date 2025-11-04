import { FaRegEdit } from "react-icons/fa";
import { MdDone } from "react-icons/md";
import { toast } from "react-toastify";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useEffect, useRef, useState } from "react";
import moment from "moment";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  student: any | null;
  onPaymentSuccess: (paidAmount?: number) => void;
}


export default function InstallmentModal({
  isOpen,
  onClose,
  student,
  onPaymentSuccess,
}: Props) {
  const { updateInstallment } = useEnquiryStore();

  const [paidFeeError, setPaidFeeError] = useState("");
  const [totalPaid, setTotalPaid] = useState(0);
  const [paymentHistory, setPaymentHistory] = useState<
    { date: string; type: string; paidBy: string; amount: number }[]
  >([]);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedInstallment, setSelectedInstallment] = useState<{
    id: string;
    dueDate: string;
    amount: string;
    rawAmount: number;
  } | null>(null);

  const [paidInstallments, setPaidInstallments] = useState<Set<string>>(
    new Set()
  );

  const [installments, setInstallments] = useState<
    { id: string; dueDate: string; amount: string; rawAmount: number }[]
  >([]);

  const totalFees = Number(student?.total_fees || 0);
  
  const generatedForStudentId = useRef<string | null>(null);

  function addDaysToDate(dateStr: any, daysToAdd: any) {
    const date = new Date(dateStr?.replace(" ", "T"));
    date.setDate(date.getDate() + daysToAdd);

    const pad = (n: any) => String(n).padStart(2, "0");
    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
      )} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )}`
    );
  }

  useEffect(() => {
    if (!student) return;
    if (generatedForStudentId.current === student.id) {
      return;
    }

    const alreadyPaid = Number(student.paid_fees || 0);
    setPaymentHistory(student.payments || []);
    setTotalPaid(alreadyPaid);
    setPaidFeeError("");

    setPaidInstallments(new Set());

    const remaining_times_pay = Number(5 - student?.transactions?.length) || 0;
    const remaining_fees =
      Number(student?.total_fees) - Number(student?.paid_fees);

    if (remaining_fees <= 0) {
      setInstallments([]);
      return;
    }
    const installment_date = student?.installment_date;
    const baseAmount = Math.ceil(remaining_fees / remaining_times_pay);
    const temp: {
      id: string;
      dueDate: string;
      amount: string;
      rawAmount: number;
    }[] = [];

    let due_date = installment_date;
    for (let i = 1; i <= remaining_times_pay; i++) {
      if(remaining_times_pay ==4 && i==1){
           due_date=addDaysToDate(installment_date,0)
      }else if( i <= remaining_times_pay){
            due_date=addDaysToDate(due_date,20)
      }

      temp.push({
        id: `${student.id}-inst-${i}`,
        dueDate: due_date,
        amount: `Rs ${baseAmount}`,
        rawAmount: baseAmount,
      });
    }
    
    setInstallments(temp);
    generatedForStudentId.current = student.id;
  }, [student]);

  const handlePayment = async () => {
    if (!student || !selectedInstallment) return;

    const currentPaid = selectedInstallment.rawAmount;
    if (isNaN(currentPaid) || currentPaid <= 0) {
      setPaidFeeError("Enter a valid paid fee amount");
      return;
    }
    if (currentPaid > totalFees) {
      setPaidFeeError("Paid amount cannot exceed total course fee.");
      toast.error("Paid amount cannot exceed total course fee.");
      return;
    }
    setPaidFeeError("");

    const body = {
      student_id: Number(student.id),
      paid_fee: currentPaid,
      installment_date: selectedInstallment.dueDate,
    };

    try {
      await updateInstallment(body);
      toast.success("Installment updated successfully");

      setInstallments((prev) =>
        prev.filter((i) => i.id !== selectedInstallment.id)
      );

      setPaidInstallments((prev) => {
        const s = new Set(prev);
        s.add(selectedInstallment.id);
        return s;
      });

      setTotalPaid((prev) => prev + currentPaid);

      setShowConfirmModal(false);
      setSelectedInstallment(null);
     onClose()
      onPaymentSuccess(currentPaid);
    } catch (error) {
      // console.error("Error updating installment", error);
      toast.error("Failed to update installment. Please try again.");
    }
  };

  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div
        className="relative bg-white rounded-lg p-7 w-full max-w-4xl shadow-xl mx-3 sm:mx-auto" // responsive update: horizontal margin on mobile
        style={{ maxHeight: "90vh", overflowY: "auto" }}
      >
        <button
          className="absolute right-5 top-4 cursor-pointer text-4xl"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Header */}
        <div className="mb-2 flex items-center">
          <span className="text-2xl font-bold mr-2">₹</span>
          <span className="font-semibold text-xl mr-3">
            Fee Details - {student.name}
          </span>
        </div>
        <div className="text-gray-700 text-sm mb-5">
          Enrollment No:{" "}
          <span className="font-medium">{student.enrollment_no}</span>
          {student.branch_name && (
            <>
              {" "}
              | Branch:{" "}
              <span className="font-medium">{student.branch_name}</span>
            </>
          )}
        </div>

        {/* Summary Row */}
        <div className="flex flex-col sm:flex-row rounded-lg mb-6 bg-gray-50 justify-center items-center px-5 py-4 space-y-4 sm:space-y-0 sm:space-x-0">
          <div className="flex-1 text-center">
            <div className="text-gray-600 text-xs mb-1">Total Fees</div>
            <div className="text-2xl font-bold">
              Rs {Number(student?.total_fees)}
            </div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-gray-600 text-xs mb-1">Paid Fees</div>
            <div className="text-2xl font-bold text-green-600">
              Rs {Number(student?.paid_fees)}
            </div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-gray-600 text-xs mb-1">Due Fees</div>
            <div className="text-2xl font-bold text-red-500">
              Rs {Number(student?.total_fees) - Number(student?.paid_fees)}
            </div>
          </div>
        </div>

        {/* Main Tables Row */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {" "}
          {/* responsive update: stack on small screens */}
          {/* Payment History */}
          <div className="flex-1 overflow-x-auto">
            {" "}
            {/* responsive update: horizontal scroll */}
            <div className="font-bold text-base mb-3">Payment History</div>
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden mb-3 min-w-[320px]">
              <thead className="bg-gray-100">
                <tr className="text-gray-500 uppercase text-xs sm:text-sm">
                  <th className="py-2 px-2 sm:px-3">Date & Time</th>
                  <th className="py-2 px-2 sm:px-3">Type</th>
                  <th className="py-2 px-2 sm:px-3">Paid By</th>
                  <th className="py-2 px-2 sm:px-3">Amount</th>
                </tr>
              </thead>
              <tbody>
                {student.transactions && student.transactions.length > 0 ? (
                  student.transactions.map((item: any, idx: any) => (
                    <tr
                      key={idx}
                      className="odd:bg-white even:bg-gray-50 text-xs sm:text-sm"
                    >
                      <td className="py-2 px-2 sm:px-3">{item.created_at}</td>
                      <td className="py-2 px-2 sm:px-3">{item.type}</td>
                      <td className="py-2 px-2 sm:px-3">{item.staff_name}</td>
                      <td className="py-2 px-2 sm:px-3 font-semibold text-gray-800">
                        Rs {Number(item.amount).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-4 px-3 text-center text-gray-500 italic"
                    >
                      No payment history found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Upcoming Installments */}
          <div className="flex-1 overflow-x-auto">
            {" "}
            {/* responsive update: horizontal scroll */}
            <div className="font-bold text-base mb-3">
              Upcoming Installments
            </div>
            <div className="overflow-y-auto max-h-60 min-w-[320px]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-500 text-left text-xs sm:text-sm">
                    <th className="py-2">Due Date</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {installments.length > 0 ? (
                    installments.map((inst) => {
                      const isPaid = paidInstallments.has(inst.id);
                      return (
                        <tr
                          key={inst.id}
                          className="border-b last:border-0 text-xs sm:text-sm"
                        >
                          <td className="py-2">{moment(inst.dueDate).format('ll') }</td>
                          <td className="py-2">{inst.amount}</td>
                          <td className="py-2">
                            <div className="flex flex-wrap gap-2">
                              {" "}
                              {/* responsive update: wrap buttons */}
                              <button
                                disabled={isPaid}
                                className={`flex items-center gap-1 font-semibold rounded px-3 py-1 ${
                                  isPaid
                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                    : "text-white bg-[#0f172a] cursor-pointer"
                                }`}
                                onClick={() => {
                                  setSelectedInstallment(inst);
                                  setShowConfirmModal(true);
                                }}
                              >
                                <MdDone className="text-lg" /> Pay
                              </button>
                              <button className="flex items-center gap-1 rounded px-3 py-1 text-black bg-gray-100 cursor-pointer">
                                <FaRegEdit className="text-lg" /> Adjust
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-4 px-3 text-center text-gray-500 italic"
                      >
                        No upcoming installments
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Confirm Payment Modal */}
        {showConfirmModal && selectedInstallment && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 min-w-[280px] max-w-md mx-3 sm:mx-auto">
              {" "}
              {/* responsive update: smaller min-width + horizontal margin */}
              <div className="font-semibold text-lg mb-2">Confirm Payment</div>
              <div className="mb-6 text-gray-800">
                Are you sure you want to mark the installment of{" "}
                <b>{selectedInstallment.amount}</b> as paid?
              </div>
              <div className="flex justify-end gap-3 flex-wrap sm:flex-nowrap">
                <button
                  className="px-5 py-2 rounded bg-gray-100 text-gray-900 font-medium"
                  onClick={() => {
                    setShowConfirmModal(false);
                    setSelectedInstallment(null);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-5 py-2 rounded bg-[#0f172a] text-white font-semibold"
                  onClick={handlePayment}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

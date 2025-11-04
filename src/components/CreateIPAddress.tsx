import { useAdminStore } from '@/store/useAdminStore';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

interface CreateIPAdressProps {
  isOpen: boolean;
  onClose: () => void;
  IPData?: any | null;
}

const CreateIPAddress = ({
  isOpen,
  onClose,
  IPData,
}: CreateIPAdressProps) => {

    const { error, fetchIPAddress, iplist,addIPAddress } = useAdminStore();
      const [submitLoading, setSubmitLoading] = useState(false);
        const [submitError, setSubmitError] = useState<string | null>(null);
      const [ip, setIp] = useState(IPData?.ip || "");
// console.log(IPData)

  useEffect(() => {
    setIp(IPData?.ip || "");
    setSubmitError(null);
    setSubmitLoading(false);
  }, [isOpen, IPData]);

        const handleSubmit = async (e: any) => {
          e.preventDefault();
          setSubmitError(null);
          setSubmitLoading(true);
          const success = await addIPAddress({ ip });
           if (success) {
      toast.success("IP Address created successfully");
      fetchIPAddress();
      onClose();
    } else {
      setSubmitError(error || "Failed to create IP address");
    }
    setSubmitLoading(false);
  };


  return (
     <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-md bg-white rounded-xl p-8 shadow-lg">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold ">
          Allow IP Address
        </h2>
        <p className="text-gray-400 mb-7">
          Manage IP Address and Permissions.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              IP Address
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none "
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              required
            />

            {/* {loading && <p>Loading...</p>} */}
            {error && <p className="text-red-600">{error}</p>}
          </div>
          {/* <div>
            <label className="block text-gray-700 font-medium mb-2">
              Duration
            </label>
            <input
                  type="number"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
            />
          </div> */}
          

          <div className="flex w-full justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-400 rounded-lg px-6 py-2 font-medium bg-white text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#121829] text-white rounded-lg px-6 py-2 font-medium cursor-pointer"
              disabled={submitLoading}
            >
              {submitLoading ? "Saving..." : IPData ? "Create" : "Create"}
            </button>
          </div>
          {submitError && (
            <div className="text-red-600 text-sm mt-2">{submitError}</div>
          )}
        </form>
      </div>
    </div>
  )
}

export default CreateIPAddress
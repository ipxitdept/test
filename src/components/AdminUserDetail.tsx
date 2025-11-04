"use client";
import { useAdminStore } from "@/store/useAdminStore";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface CreateAdminUserDetailProps {
  isOpen: boolean;
  onClose: () => void;
  userData?: any | null;
}

export default function AdminUserDetail({
  isOpen,
  onClose,
  userData,
}: CreateAdminUserDetailProps) {
  const { error, addUser, fetchUser, user, updateUser } = useAdminStore();
  const {
    role,
    fetchRoleForUser,
    branches,
    fetchBranches,
    fetchBatch,
    batch,
    fetchAssignTestList,
    assignTest,
  } = useAdminStore();

  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Use strings for selects to avoid type mismatch with DOM values
  const [name, setName] = useState<string>(userData?.name || "");
  const [email, setEmail] = useState<string>(userData?.email || "");
  const [phone, setPhone] = useState<string>(userData?.phone || "");
  const [password, setPassword] = useState<string>(userData?.password || "");
  const [roleId, setRoleId] = useState<string>(
    userData?.role ? String(userData.role) : ""
  );
  const [branchId, setBranchId] = useState<any>(
    userData?.branch_id ? String(userData.branch_id) : ""
  );
  const [selectedBatches, setSelectedBatches] = useState<string[]>(
    userData?.batches?.map((b: any) => String(b.batch_id)) || []
  );
  const [userId, setUserId] = useState<string>(
    userData?.user_id ?? userData?.id ?? ""
  );

  const roleIds = [1, 2];

  useEffect(() => {
    if (isOpen && userData) {
      setName(userData.name || "");
      setEmail(userData.email || "");
      setPhone(userData.phone || "");
      setPassword("");
      setBranchId(userData.branch_id ? String(userData.branch_id) : "");
      setRoleId(userData.role ? String(userData.role) : "");
      setUserId(userData.id ? String(userData.id) : "");
      setSelectedBatches(
        userData.batches?.map((b: any) => String(b.batch_id)) || []
      );
    } else if (isOpen && !userData) {
      // creating new user
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setBranchId("");
      setRoleId("");
      setUserId("");
      setSelectedBatches([]);
    }
  }, [isOpen, userData]);

  useEffect(() => {
    if (isOpen) {
      fetchRoleForUser();
      fetchBranches();
      fetchAssignTestList();
    }
  }, [isOpen, fetchRoleForUser, fetchBranches, fetchAssignTestList]);

  useEffect(() => {
    if (isOpen && userData?.branch_id) {
      setBranchId(Number(userData.branch_id));
    }
  }, [isOpen, userData, branches]);

  useEffect(() => {
    if (isOpen && Number(roleId) === 1) {
      fetchBatch();
    }
  }, [isOpen, roleId, fetchBatch]);

  if (!isOpen) return null;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitError(null);

    if (!name || !email || !phone || roleId === "") {
      setSubmitError("All fields are required.");
      setSubmitLoading(false);
      return;
    }

    const roleIdNum = Number(roleId);

    if (userData && roleIds.includes(roleIdNum) && !branchId) {
      setSubmitError("Please select a branch for the selected role.");
      setSubmitLoading(false);
      return;
    }

    if (!userData && !password) {
      setSubmitError("Password is required for new users.");
      return;
    }

    if (userData && roleIdNum === 1 && selectedBatches.length === 0) {
      // setSubmitError("Please assign a batch for the teacher.");
      toast.error("Please assign a batch for the teacher.");
      setSubmitLoading(false);
      return;
    }

    if (roleIdNum === 1) {
      const conflictingBatches = selectedBatches.filter(
        (batchId) =>
          Array.isArray(assignTest) &&
          assignTest.some(
            (assign: any) =>
              assign.batch_id === batchId &&
              assign.user_id !== String(userId) &&
              assign.status === "1"
          )
      );

      if (conflictingBatches.length > 0) {
        setSubmitError(
          "One or more selected batches are already assigned to other users."
        );
        setSubmitLoading(false);
        return;
      }
    }

    if (!userData) {
      if (user.some((u: any) => u.email === email)) {
        setSubmitError("This email is already registered.");
        return;
      }
      if (user.some((u: any) => u.phone === phone)) {
        setSubmitError("This phone number is already registered.");
        return;
      }
    }

    setSubmitLoading(true);
    try {
      if (userData) {
        await updateUser({
          user_id: Number(userData.id),
          name,
          email,
          phone,
          role: roleIdNum,
          branch_id: roleIds.includes(roleIdNum) ? Number(branchId) : undefined,
          batch_id: roleIdNum === 1 ? selectedBatches.map(Number) : undefined,
        });
        toast.success("User Updated Successfully");
      } else {
        await addUser({
          name,
          email,
          phone,
          password,
          role: roleIdNum,
        });
        toast.success("User Created Successfully");
      }

      onClose();
      fetchUser();
    } catch (err: any) {
      setSubmitError(
        err?.response?.data?.message || err?.message || "Failed to create user"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur flex items-center justify-center z-50 px-2">
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-xl p-10 shadow-lg mx-2 md:mx-auto">
        <button
          className="absolute right-4 top-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold">
          {userData ? "Edit User" : "Create User"}
        </h2>
        <p className="text-gray-400 mb-7">
          Manage user details and permissions.
        </p>

        <form
          className="grid gap-6 grid-cols-1 md:grid-cols-2"
          onSubmit={handleSubmit}
        >
          {userData && (
            <input type="hidden" value={userId} readOnly name="userId" />
          )}

          <div className="flex flex-col">
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            {error && <p className="text-red-600">{error}</p>}
          </div>

          <div className="flex flex-col">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-gray-700 font-medium mb-2">
              Phone
            </label>
            <input
              type="text"
              inputMode="numeric"
              pattern="\d*"
              maxLength={10}
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, "");
                setPhone(value);
              }}
              required
            />
          </div>

          {!userData && (
            <div className="flex flex-col">
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}

          <div className="flex flex-col">
            <label className="block text-gray-700 font-medium mb-2">Role</label>
            <select
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
              required
            >
              <option value="">Select role...</option>
              {role.map((r: any) => (
                <option key={r.id} value={String(r.id)}>
                  {r.title}
                </option>
              ))}
            </select>
          </div>

          {userData && roleId !== "" && roleIds.includes(Number(roleId)) && (
            <div className="flex flex-col">
              <label className="block text-gray-700 font-medium mb-2">
                Branch
              </label>
              <select
                className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-blue-300"
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
                required
              >
                <option value="">Select branch...</option>
                {branches.map((b: any) => (
                  <option key={b.id} value={String(b.id)}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {userData && Number(roleId) === 1 && (
            <div className="flex flex-col md:col-span-2">
              <label className="block text-gray-700 font-medium mb-2">
                Assign Batches
              </label>
              <div className="border rounded px-3 py-2 bg-gray-50 flex flex-col gap-2 max-h-44 overflow-y-auto">
                {batch.map((b: any) => {
                  // console.log(assignTest)
                  // const isAssignedToOther = (assignTest ?? []).some(
                  //   (assign: any) =>
                  //     assign.batch_id === String(b.id) &&
                  //     assign.user_id !== String(userId) &&
                  //     assign.status === "1"
                  // );
                  const isAssignedToOther = Array.isArray(assignTest)
                    ? assignTest.some(
                        (assign: any) =>
                          assign.batch_id === String(b.id) &&
                          assign.user_id !== String(userId) &&
                          assign.status === "1"
                      )
                    : false;

                  // console.log(isAssignedToOther)

                  return (
                    <label
                      key={b.id}
                      className={`flex items-center gap-2 text-[15px] rounded px-3 py-1 ${
                        isAssignedToOther
                          ? "bg-gray-200 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        value={String(b.id)}
                        checked={selectedBatches.includes(String(b.id))}
                        disabled={isAssignedToOther}
                        onChange={(e) => {
                          if (e.target.checked && !isAssignedToOther) {
                            setSelectedBatches([
                              ...selectedBatches,
                              String(b.id),
                            ]);
                          } else {
                            setSelectedBatches(
                              selectedBatches.filter((x) => x !== String(b.id))
                            );
                          }
                        }}
                      />
                      {b.title || b.name} ({b.branch_name}){" "}
                      <span>{b.created_at.split(" ")[0]}</span>
                      <span>{b.name}</span>
                      {isAssignedToOther && (
                        <span className="ml-2 text-red-600 text-xs">
                          (Already assigned)
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="md:col-span-2 flex justify-end gap-3 pt-2 flex-wrap">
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
              {submitLoading ? "Saving..." : userData ? "Update" : "Create"}
            </button>
          </div>

          {submitError && (
            <div className="text-red-600 text-sm mt-2 md:col-span-2">
              {submitError}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import * as yup from "yup";
import { FaLock, FaPen, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { motion } from "motion/react";

const schema = yup
  .object({
    email: yup.string().required("Email is required"),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
  })
  .required();

const studentSchema = yup.object({
  email: yup.string().required("Email is required").email("Invalid email"),
  enrollment_no: yup.string().required("Enrollment number is required"),
});

const page = () => {
  const router = useRouter();
  const { login, user, loading, studentLogin } = useAuthStore();
  const [activeTab, setActiveTab] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    document.title = `Login`;
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const {
    register: studentRegister,
    handleSubmit: handleStudentSubmit,
    formState: { errors: studentErrors },
  } = useForm({
    resolver: yupResolver(studentSchema),
    mode: "onSubmit",
  });

  // const onStudentSubmit = async (data: { email: string; enrollment_no: string }) => {
  //   try {
  //     const res = await studentLogin(data.email, data.enrollment_no);

  //     if (res?.data) {
  //       const userData = res.data;

  //       router.push("/students/dashboard");
  //       toast.success(`Welcome, ${userData.name}!`);
  //     } else {
  //       toast.error("Login failed: No user data received.");
  //     }
  //   } catch (error) {
  //     toast.error("Login failed! Please check your email and enrollment number.");
  //     console.error("Student login error:", error);
  //   }
  // };

  const onStudentSubmit = async (data: {
    email: string;
    enrollment_no: string;
  }) => {
    try {
      const res = await studentLogin(data.email, data.enrollment_no);

      if (res?.token) {
        await fetch("/api/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: res.token }),
        });

        router.push("/students/profile");
        toast.success(`Welcome, ${res.data.name}!`);
      } else {
        toast.error("Login failed: No token received.");
      }
    } catch (error) {
      toast.error(
        "Login failed! Please check your email and enrollment number."
      );
      // console.error("Student login error:", error);
    }
  };

  const onSubmit = async (data: { email: string; password: string }) => {
    try {
      const res = await login(data.email, data.password);
      // console.log(res);

      if (res?.data) {
        const roleId = res.data.role;
        const token = res.token;
        // console.log(roleId);
        await fetch("/api/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, role: roleId }),
        });

        if (roleId === "2") {
          router.push("/dashboard");
        } else if (roleId === "1") {
          router.push("/teacher/tests");
        } else if (roleId === "4") {
          router.push("/admin/dashboard");
        } else {
          router.push("/dashboard/teacher");
        }
        toast.success(`Welcome, ${res.data.name}!`);
      }
    } catch (err) {
      // toast.error("Login failed! Please check your credentials.");
      // console.error("Login failed", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100">
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image section */}
        <div className="flex-1 h-64 md:h-[600px]">
          <img
            src="/assets/logIn.png"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Form section */}
        <div className="flex-1 p-6 sm:p-10 md:p-16 text-center">
          <img
            src="/assets/vedantshrilogo.png"
            alt="Login Illustration"
            className="mx-auto max-w-[40%] md:max-w-[20%] rounded-lg"
          />
          <h2 className="text-2xl md:text-4xl mb-2 font-bold text-[#000000] mt-7">
            Welcome!
          </h2>

          {/* Toggle buttons */}
          <div className="flex bg-[#f7faff] rounded-xl mb-8 w-full max-w-sm mx-auto shadow-sm">
            <button
              className={`flex-1 py-2 text-lg font-semibold rounded-lg transition cursor-pointer ${
                activeTab === "Login"
                  ? "bg-white shadow text-black"
                  : "bg-transparent text-gray-400"
              }`}
              onClick={() => setActiveTab("Login")}
            >
              Login
            </button>
            <button
              className={`flex-1 py-2 text-lg font-semibold rounded-lg transition cursor-pointer ${
                activeTab === "Student"
                  ? "bg-white shadow text-black"
                  : "bg-transparent text-gray-400"
              }`}
              onClick={() => setActiveTab("Student")}
              tabIndex={-1}
            >
              Student
            </button>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#e31e24] mb-6 mt-4">
            Login
          </h2>

          {activeTab === "Login" && (
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaUser />
                </span>
                <input
                  type="text"
                  {...register("email")}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-10 py-3 border-b border-gray-300 focus:outline-none focus:border-[#09327f] text-gray-700 placeholder-gray-400"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaLock />
                </span>
                <input
                  type="password"
                  {...register("password")}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-3 border-b border-gray-300 focus:outline-none focus:border-[#09327f] text-gray-700 placeholder-gray-400"
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <motion.button
                // whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 2.5 }}
                type="submit"
                className="w-40 mx-auto bg-[#e31e24] hover:bg-[#b5171f] cursor-pointer text-white font-semibold py-2.5 rounded-full transition duration-300 mt-6 block"
              >
                {loading ? "Logging in..." : "Login"}
              </motion.button>
            </form>
          )}

          {activeTab === "Student" && (
            <form
              onSubmit={handleStudentSubmit(onStudentSubmit)}
              className="space-y-4"
            >
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaUser />
                </span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...studentRegister("email")}
                  className="w-full pl-10 pr-3 py-3 border-b border-gray-300 focus:outline-none focus:border-[#09327f]"
                />
                {studentErrors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {studentErrors.email.message}
                  </p>
                )}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaPen />
                </span>
                <input
                  type="text"
                  placeholder="Enrollment Number"
                  {...studentRegister("enrollment_no")}
                  className="w-full pl-10 pr-3 py-3 border-b border-gray-300 focus:outline-none focus:border-[#09327f]"
                />
                {studentErrors.enrollment_no && (
                  <p className="text-red-500 text-xs mt-1">
                    {studentErrors.enrollment_no.message}
                  </p>
                )}
              </div>
              <motion.button
                // whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 2.5 }}
                type="submit"
                className="w-40 mx-auto bg-[#e31e24] hover:bg-[#b5171f] cursor-pointer text-white font-semibold py-2.5 rounded-full transition duration-300 mt-6 block"
              >
                {loading ? "Logging in..." : "Login"}
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default page;

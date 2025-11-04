"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { ReactNode, useMemo, useState } from "react";
import { IoClose, IoChevronDown, IoBookOutline } from "react-icons/io5";
import { motion } from "motion/react";
import { GiHamburgerMenu } from "react-icons/gi";
import { VscGraph } from "react-icons/vsc";
import { LuUsers, LuGraduationCap } from "react-icons/lu";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { TfiWrite } from "react-icons/tfi";
import { BsFolder } from "react-icons/bs";
import { CiCirclePlus } from "react-icons/ci";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { FaRegEdit, FaUserCircle } from "react-icons/fa";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { PiUsersThreeBold } from "react-icons/pi";

interface LinkItem {
  href: string;
  label: string;
  icon?: ReactNode;
}

interface MenuItem {
  label: string;
  icon?: ReactNode;
  href?: string; // simple link
  children?: LinkItem[]; // if present => dropdown
  onClick?: () => void;
}

interface NavItemProps extends LinkItem {
  closeSidebar: () => void;
}

const NavItem: React.FC<NavItemProps> = ({
  href,
  label,
  icon,
  closeSidebar,
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <motion.div
      whileTap={{
        scale: 1.1,
        transition: { duration: 0.3, ease: "easeInOut" },
      }}
    >
      <Link
        href={href}
        onClick={closeSidebar}
        className={`flex items-center font-semibold gap-2 px-4 py-2 rounded-md transition ${
          isActive
            ? "bg-white text-[#e31e24]"
            : "hover:bg-white hover:text-[#e31e24]"
        }`}
      >
        {icon}
        <span>{label}</span>
      </Link>
    </motion.div>
  );
};

interface NavGroupProps {
  label: string;
  icon?: ReactNode;
  children: LinkItem[];
  closeSidebar: () => void;
}

const NavGroup: React.FC<NavGroupProps> = ({
  label,
  icon,
  children,
  closeSidebar,
}) => {
  const pathname = usePathname();
  const isOnChild = useMemo(
    () => children.some((c) => pathname.startsWith(c.href)),
    [children, pathname]
  );
  const [open, setOpen] = useState(isOnChild);

  return (
    <div className="rounded-md">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-2 rounded-md transition ${
          open
            ? "bg-white text-[#e31e24]"
            : "hover:bg-white hover:text-[#e31e24]"
        }`}
        aria-expanded={open}
        aria-controls={`group-${label.replace(/\s+/g, "-").toLowerCase()}`}
        type="button"
      >
        <span className="flex items-center gap-2">
          {icon}
          <span>{label}</span>
        </span>
        <IoChevronDown
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          size={18}
        />
      </button>

      {open && (
        <div
          id={`group-${label.replace(/\s+/g, "-").toLowerCase()}`}
          className="mt-1 ml-3 border-l border-white/30"
        >
          <div className="pl-2 space-y-1">
            {children.map((item) => (
              <NavItem key={item.href} {...item} closeSidebar={closeSidebar} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const user = useAuthStore((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { logout } = useAuthStore();
  const isStudent = user && !!user.enrollment_no;

  const handleLogout = async () => {
    await fetch("/api/session", { method: "DELETE" });
    logout();
    router.replace("/login");
    router.refresh();
  };

  const menusByRole: Record<string, MenuItem[]> = {
    staff: [
      { href: "/dashboard", label: "Dashboard", icon: <VscGraph size={22} /> },
      { href: "/enquiries", label: "Enquiries", icon: <TfiWrite size={22} /> },
      { href: "/student", label: "Students", icon: <LuUsers size={22} /> },
      {
        href: "/fees",
        label: "Fees",
        icon: <MdOutlineCurrencyRupee size={22} />,
      },
      {
        href: "/runningSyllabus",
        label: "Running Syllabus",
        icon: <BsFolder size={22} />,
      },
    ],
    teacher: [
      {
        href: "/teacher/tests",
        label: "Tests",
        icon: <IoBookOutline size={22} />,
      },
      {
        href: "/teacher/question-bank",
        label: "Question Bank",
        icon: <CiCirclePlus size={22} />,
      },
      {
        href: "/teacher/test-analytics",
        label: "Test Analytics",
        icon: <TbBrandGoogleAnalytics size={22} />,
      },
      {
        href: "/teacher/syllabus",
        label: "Syllabus",
        icon: <BsFolder size={22} />,
      },
      { href: "/teacher/notes", label: "Notes", icon: <BsFolder size={22} /> },
    ],
    admin: [
      {
        href: "/admin/dashboard",
        label: "Dashboard",
        icon: <VscGraph size={22} />,
      },
      {
        href: "/admin/cash-flow",
        label: "Cash-Flow",
        icon: <MdOutlineCurrencyRupee size={22} />,
      },
      {
        label: "Student",
        icon: <LuGraduationCap size={22} />,
        children: [
          { href: "/admin/student/enquiries", label: "Enquiries" },
          { href: "/admin/student/admission", label: "Admission" },
        ],
      },
      { href: "/admin/users", label: "Users", icon: <LuUsers size={22} /> },
      {
        label: "Teacher",
        icon: <LiaChalkboardTeacherSolid size={22} />,
        children: [
          { href: "/admin/teacher/application", label: "Application" },
          { href: "/admin/teacher/courses", label: "Courses" },
        ],
      },
      {
        label: "Staff",
        icon: <PiUsersThreeBold size={22} />,
        children: [
          { href: "/admin/staff/branches", label: "Branches" },
          { href: "/admin/staff/sources", label: "Sources" },
          { href: "/admin/staff/batch", label: "Batch Timing" },
        ],
      },
      { href: "/admin/ip", label: "Allow IP", icon: <LuUsers size={22} /> },
      { href: "/admin/logs", label: "Logs", icon: <LuUsers size={22} /> },
    ],
    student: [
      {
        href: "/students/fees",
        label: "Fees",
        icon: <MdOutlineCurrencyRupee size={22} />,
      },
      { href: "/students/test", label: "Test", icon: <FaRegEdit size={22} /> },
      {
        href: "/students/question",
        label: "Analytics",
        icon: <IoBookOutline size={22} />,
      },
      { href: "/students/notes", label: "Notes", icon: <BsFolder size={22} /> },
      {
        href: "/students/profile",
        label: "Profile",
        icon: <FaUserCircle size={22} />,
      },
    ],
  };

  const role = isStudent ? "student" : user?.title?.toLowerCase() || "";
  const menus = menusByRole[role] || [];

  return (
    <>
      <div className="lg:hidden md:h-auto h-[88px] w-full flex items-center justify-center bg-[#2e2e3a] text-white shadow-lg">
        <button onClick={() => setIsOpen(true)}>
          <GiHamburgerMenu />
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-opacity-40 lg:hidden bg-black/5 backdrop-blur flex items-center justify-center z-50 px-2"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 w-60 h-screen bg-[#415265] text-white shadow-lg z-50 transition-transform duration-300
        lg:static lg:translate-x-0 flex flex-col overflow-y-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:transform-none`}
      >
        <div className="lg:hidden flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <IoClose size={26} />
          </button>
        </div>

        <div className="flex items-center mt-4 mb-4 gap-4 px-3 py-1.5 rounded cursor-pointer text-white">
          <img
            src="/assets/vedantshrilogo.png"
            alt="Logo"
            className="w-auto h-15"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-semibold">Welcome!</span>
            <div className="text-md text-red-400">{user?.name || "User"}</div>
          </div>
        </div>

        <nav className="p-4 space-y-2 text-md font-semibold">
          {menus.map((item) =>
            item.children ? (
              <NavGroup
                key={item.label}
                label={item.label}
                icon={item.icon}
                children={item.children}
                closeSidebar={() => setIsOpen(false)}
              />
            ) : (
              <NavItem
                key={item.href!}
                href={item.href!}
                label={item.label}
                icon={item.icon}
                closeSidebar={() => setIsOpen(false)}
              />
            )
          )}
        </nav>

        <div className="px-4 mt-auto pb-4">
          <motion.button
            whileTap={{
              scale: 1.1,
              transition: { duration: 0.3, ease: "easeInOut" },
            }}
            onClick={() => {
              setIsOpen(false);
              handleLogout();
            }}
            className="flex w-full items-center gap-2 px-4 py-2 rounded-md transition bg-white text-[#e31e24] font-semibold hover:bg-[#fbeaea]"
          >
            <div className="flex items-center justify-center cursor-pointer gap-4">
              <FiLogOut /> Logout
            </div>
          </motion.button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useEffect } from "react";
import { FiSearch } from "react-icons/fi";

interface SearchBarStudentProps {
  filterName: string;
  setFilterName: (value: string) => void;
  filterEnrollNo: string;
  setFilterEnrollNo: (value: string) => void;
  filterMobile: string;
  setFilterMobile: (value: string) => void;
  filterCourse: string;
  setFilterCourse: (value: string) => void;
  filterBatch: string;
  setFilterBatch: (value: string) => void;
}

export default function SearchBarStudent({
  filterName,
  setFilterName,
  filterEnrollNo,
  setFilterEnrollNo,
  filterMobile,
  setFilterMobile,
  filterCourse,
  setFilterCourse,
  filterBatch,
  setFilterBatch,
}: SearchBarStudentProps) {
  const { courses, fetchCourses, fetchBatch, batch } = useEnquiryStore();
  useEffect(() => {
    fetchCourses();
    fetchBatch();
  }, [fetchCourses, fetchBatch]);

  return (
    <div className="bg-[#f6f7fa] p-4 rounded-xl shadow flex flex-wrap items-end gap-4 w-full max-w-full overflow-x-auto">
      <div className="flex flex-col flex-1 min-w-[140px] sm:min-w-[160px] md:min-w-[180px]">
        <label className="text-gray-600 mb-1 ml-1 text-sm">Name</label>
        <input
          type="text"
          value={filterName}
          onChange={(e) => setFilterName(e.target.value)}
          placeholder="Student Name"
          className="w-full px-4 py-2 rounded border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm sm:text-base"
        />
      </div>
      <div className="flex flex-col flex-1 min-w-[140px] sm:min-w-[160px] md:min-w-[180px]">
        <label className="text-gray-600 mb-1 ml-1 text-sm">Enroll. No</label>
        <input
          type="text"
          value={filterEnrollNo}
          onChange={(e) => setFilterEnrollNo(e.target.value)}
          placeholder="Enrollment No."
          className="w-full px-4 py-2 rounded border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm sm:text-base"
        />
      </div>
      <div className="flex flex-col flex-1 min-w-[140px] sm:min-w-[160px] md:min-w-[180px]">
        <label className="text-gray-600 mb-1 ml-1 text-sm">Mobile</label>
        <input
          type="text"
          value={filterMobile}
          onChange={(e) => setFilterMobile(e.target.value)}
          placeholder="Mobile No."
          className="w-full px-4 py-2 rounded border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm sm:text-base"
        />
      </div>
      <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[140px] md:min-w-[160px]">
        <label className="text-gray-600 mb-1 ml-1 text-sm">Course</label>
        <select
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
          className="w-full px-4 py-2 rounded border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm sm:text-base"
        >
          <option value="">All Courses</option>
          {Array.isArray(courses) ? (
            courses.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))
          ) : (
            <option disabled>Loading courses...</option>
          )}
        </select>
      </div>
      <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[140px] md:min-w-[160px]">
        <label className="text-gray-600 mb-1 ml-1 text-sm">Batch</label>
        <select
          value={filterBatch}
          onChange={(e) => setFilterBatch(e.target.value)}
          className="w-full px-4 py-2 rounded border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm sm:text-base"
        >
          <option value="">All Batches</option>
          {Array.isArray(batch) ? (
            batch.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))
          ) : (
            <option disabled>Loading batches...</option>
          )}
        </select>
      </div>
    </div>
  );
}


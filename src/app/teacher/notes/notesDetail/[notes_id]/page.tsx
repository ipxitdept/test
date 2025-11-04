"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import NotesDetailModal from "@/components/NotesDetailModal";
import { useTeacherStore } from "@/store/useTeacherStore";
import { FaUserAlt } from "react-icons/fa";

const Page = () => {
  const { notes_id } = useParams();
  const fetchNoteDetails = useTeacherStore((state) => state.fetchNoteDetails);
  const [noteData, setNoteData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!notes_id) return;
    setLoading(true);
    fetchNoteDetails(notes_id)
      .then((data: any) => {
        setNoteData(data);
        setError(null);
      })
      .catch((err: any) => {
        setError(err.message || "Failed to load note details");
        setNoteData(null);
      })
      .finally(() => setLoading(false));
  }, [notes_id, fetchNoteDetails]);
  useEffect(() => {
    document.title = `Notes | Teacher`;
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <img src="/assets/redSpin.svg" alt="Loading..." className="h-12 w-12" />
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-600 py-10">Error: {error}</p>;
  }

  if (!noteData) {
    return (
      <div className="text-center text-gray-500 py-6 text-lg">
        <div className="text-4xl flex justify-center items-center py-4">
          <FaUserAlt />
        </div>
        <h6>No data available</h6>
        <p className="text-gray-400">No note details found.</p>
      </div>
    );
  }

  return <NotesDetailModal noteData={noteData} />;
};

export default Page;

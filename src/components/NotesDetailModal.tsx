import React from 'react'
import { IoBookOutline } from 'react-icons/io5'

const NotesDetailModal = ({ noteData }: any) => {
  // console.log(noteData)


  const hasContent = noteData.content && noteData.content.trim() !== "";

  // If no content
  if (!hasContent) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        No data available
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-10" style={{ userSelect: "none" }}>
      <div className="mt-6 bg-white shadow rounded-lg p-6 w-full max-w-7xl mx-auto">
        {/* <div className="mb-8"> */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-2 w-full">
            <div className="px-4 mb-5 text-center md:text-left flex-1">
              <h1 className="text-3xl px-5 font-bold text-gray-800 drop-shadow flex gap-3 items-center">
                <IoBookOutline />
                Detailed Notes
              </h1>
              {/* <p className="text-gray-600 px-5 mt-2 text-sm">
                Preview notes that your student will see.
              </p> */}
            </div>
          </div>
        {/* </div> */}
      </div>

      <main className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg px-10">
        
        
        
<div className='bg-white shadow-2xl rounded-2xl p-6 mb-4 border'>
  <h2 className="text-3xl font-semibold text-gray-700 mb-6 text-center underline ">
          {noteData.topic}
        </h2>
        <article
          className=""
          dangerouslySetInnerHTML={{ __html: noteData.content || "<p>No content available</p>" }}
        />
</div>
        <p className="mt-16 text-sm text-center text-gray-500">
          Created At: {noteData.created_at}
        </p>
      </main>
    </div>
  )
}

export default NotesDetailModal

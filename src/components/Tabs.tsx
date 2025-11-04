// "use client"
// import React, { useState } from 'react'
// import Enquiry, { Inputs } from './Enquiry'
// import Active from './Active'
// import Converted from './Converted'


// const Tabs = () => {
//     const tab = ["New Enquiry","Active","Converted","Cancelled"]
//     const [activeTab,setActiveTab] = useState("New Enquiry")
//     const [submission,setSubmission] = useState<any[]>([])
//     const [enquiries, setEnquiries] = useState<Inputs[]>([]);
//     // const handleSubmission = (data:any)
//     const handleAddEnquiry = (newEnquiry: Inputs) => {
//     setEnquiries((prev) => [...prev, newEnquiry]);
    
//   };
//   return (
//     <>
//     <div className='flex flex-col items-center'>
//         <div className='gap-6 bg-white flex justify-around py-2 w-full'>
//             {tab.map((item,key)=>{
//                 return <button 
//                 key={item} 
//                 onClick={()=>setActiveTab(item)} 
//                 className={`relative text-sm md:text-lg font-medium rounded-md transition-colors duration-300 
//               ${
//                 activeTab === item 
//                 ? item === "New Enquiry"
//                   ? "text-blue-900 bg-blue-300 px-2 py-2 md:px-20"
//                   : item === "Active"
//                   ?  "text-green-900 bg-green-300 px-2 py-2 md:px-20"
//                   : item === "Converted"
//                   ? "bg-yellow-300 text-yellow-900 px-2 py-2 md:px-20"
//                     : "bg-red-300 text-red-900 px-2 py-2 md:px-20"
//                 : "text-gray-700 py-2 md:px-20"
//               }`}>
//                 {item}
//                 </button>
//             })}

             
//         </div>
//         <div className="mt-6 bg-white shadow rounded-lg p-6 w-full md:max-w-8xl ">
//                 {activeTab === "New Enquiry" && <Enquiry onAddEnquiry={handleAddEnquiry}/>}
//                 {activeTab === "Active" && <Active data={enquiries}/>}
//                 {activeTab === "Converted" && <Converted data={enquiries}/>}
//                 {activeTab === "Cancelled" && <p>Here are the reviews...</p>}
//         </div>
//     </div>
//     </>
//   )
// }

// export default Tabs
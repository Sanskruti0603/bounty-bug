// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import GLOBALS from "../constant";

// const MyBugs = () => {
//   const token = localStorage.getItem("token");

//   const [bugs, setBugs] = useState([]);
//   const [selectedBug, setSelectedBug] = useState(null);
//   const [solutions, setSolutions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [solutionLoading, setSolutionLoading] = useState(false);

//   useEffect(() => {
//     fetchMyBugs();
//   }, []);

//   const fetchMyBugs = async () => {
//     try {
//       const response = await axios.post(
//         `${GLOBALS.api}/bug/get-my-bugs`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       setBugs(response.data.data);
//       setLoading(false);
//     } catch (error) {
//       console.error(error);
//       setLoading(false);
//     }
//   };

//   const fetchSolutions = async (bugId) => {
//     try {
//       setSolutionLoading(true);

//       const response = await axios.get(
//         `${GLOBALS.api}/bugSubmit/get-solutions/${bugId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       setSolutions(response.data.data);
//       setSolutionLoading(false);
//     } catch (error) {
//       console.error(error);
//       setSolutionLoading(false);
//     }
//   };

//   const handleBugClick = (bug) => {
//     setSelectedBug(bug);
//     fetchSolutions(bug._id);
//   };

//   if (loading) return <div className="p-10">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-gray-100 p-10">
//       <h1 className="text-3xl font-bold mb-8 text-indigo-600">
//         My Created Bugs
//       </h1>

//       {/* My Bugs Grid */}
//       <div className="grid md:grid-cols-3 gap-6 mb-10">
//         {bugs.map((bug) => (
//           <div
//             key={bug._id}
//             onClick={() => handleBugClick(bug)}
//             className="bg-white p-6 rounded-xl shadow-md cursor-pointer hover:shadow-xl transition"
//           >
//             <h2 className="text-xl font-semibold mb-3">{bug.title}</h2>

//             <p className="text-gray-600 line-clamp-2">{bug.description}</p>

//             <div className="mt-4 font-bold text-green-600">
//               ₹{bug.bountyAmount}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Selected Bug Details */}
//       {selectedBug && (
//         <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
//           <h2 className="text-2xl font-bold mb-4 text-indigo-600">
//             {selectedBug.title}
//           </h2>

//           <p className="mb-4">{selectedBug.description}</p>

//           <div className="flex justify-between items-center">
//             <span className="font-bold text-green-600">
//               ₹{selectedBug.bountyAmount}
//             </span>

//             <span
//               className={`px-4 py-1 rounded-full text-sm ${
//                 selectedBug.status === "open"
//                   ? "bg-green-100 text-green-600"
//                   : selectedBug.status === "review"
//                     ? "bg-yellow-100 text-yellow-600"
//                     : "bg-red-100 text-red-600"
//               }`}
//             >
//               {selectedBug.status}
//             </span>
//           </div>
//         </div>
//       )}

//       {selectedBug && (
//         <div>
//           <h3 className="text-2xl font-bold mb-6 text-indigo-600">
//             Submitted Solutions
//           </h3>

//           {solutionLoading ? (
//             <p>Loading solutions...</p>
//           ) : solutions.length === 0 ? (
//             <p>No solutions submitted yet.</p>
//           ) : (
//             <div className="space-y-6">
//               {solutions.map((solution) => (
//                 <div
//                   key={solution._id}
//                   className="bg-white p-6 rounded-xl shadow-md"
//                 >
//                   <p className="mb-3">{solution.descriptionOfFix}</p>

//                   <a
//                     href={solution.proof}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="text-blue-600 underline"
//                   >
//                     View Proof
//                   </a>

//                   <div className="mt-4 text-sm text-gray-500">
//                     Submitted by: {solution.submittedBy?.firstName}{" "}
//                     {solution.submittedBy?.lastName}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyBugs;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import GLOBALS from "../constant";

const MyBugs = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBugs();
  }, []);

  const fetchMyBugs = async () => {
    try {
      const response = await axios.post(
        `${GLOBALS.api}/bug/get-my-bugs`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setBugs(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-indigo-600">
        My Created Bugs
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {bugs.map((bug) => (
          <div
            key={bug._id}
            onClick={() => navigate(`/creator-bug/${bug._id}`)}
            className="bg-white p-6 rounded-xl shadow-md cursor-pointer hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold mb-3">{bug.title}</h2>

            <p className="text-gray-600 line-clamp-2">{bug.description}</p>

            <div className="mt-4 font-bold text-green-600">
              ₹{bug.bountyAmount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBugs;

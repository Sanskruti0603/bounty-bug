import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import GLOBALS from "../constant";

const BugDetails = () => {
  const { id } = useParams();
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  let bugId = id;
  let navigate = useNavigate();

  useEffect(() => {
    fetchBug();
  }, [id]);

  const fetchBug = async () => {
    try {
      const response = await axios.post(
        `${GLOBALS.api}/bug/get-bug-byId/${bugId}`,
      );
      console.log(response);
      setBug(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch bug details");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading bug details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-xl">
        {error}
      </div>
    );
  }

  if (!bug) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Bug not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-indigo-600">{bug.title}</h1>

        <div className="flex justify-between items-center mb-6">
          <span className="text-green-600 font-bold text-xl">
            ₹{bug.bountyAmount}
          </span>

          <span
            className={`px-4 py-1 rounded-full text-sm ${
              bug.status === "open"
                ? "bg-green-100 text-green-600"
                : bug.status === "review"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
            }`}
          >
            {bug.status}
          </span>
        </div>

        <p className="text-gray-700 leading-relaxed mb-6">{bug.description}</p>

        {bug.bugCreatorId && (
          <div className="text-sm text-gray-500 mb-6">
            Created by: {bug.bugCreatorId.firstName} {bug.bugCreatorId.lastName}
          </div>
        )}

        <button
          disabled={bug.status === "closed"}
          onClick={() => navigate(`/submit-solution/${bug._id}`)}
          className={`px-6 py-2 rounded-lg transition 
    ${
      bug.status === "closed"
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700 text-white"
    }`}
        >
          Submit Solution
        </button>
      </div>
    </div>
  );
};

export default BugDetails;

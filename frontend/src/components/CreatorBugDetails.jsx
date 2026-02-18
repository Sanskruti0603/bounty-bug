import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import GLOBALS from "../constant";

const CreatorBugDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [bug, setBug] = useState(null);
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBug();
    fetchSolutions();
  }, []);

  const fetchBug = async () => {
    try {
      const response = await axios.get(`${GLOBALS.api}/bug/get-bug/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBug(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSolutions = async () => {
    try {
      const response = await axios.post(
        `${GLOBALS.api}/bugSubmit/get-solutions/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(response.data.data);
      setSolutions(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleAcceptSolution = async (solutionId) => {
    try {
      await axios.post(
        `${GLOBALS.api}/bug/approve-reject-solution/${solutionId}`,
        {
          data: "approved",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Solution Approved 🎉");

      fetchBug();
      fetchSolutions();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        ← Back
      </button>

      {/* Bug Details */}
      {bug && (
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
          <h1 className="text-3xl font-bold text-indigo-600 mb-4">
            {bug.title}
          </h1>

          <p className="mb-6">{bug.description}</p>

          <div className="flex justify-between items-center">
            <span className="font-bold text-green-600">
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
        </div>
      )}

      <h2 className="text-2xl font-bold mb-6 text-indigo-600">
        Submitted Solutions
      </h2>

      {solutions.length === 0 ? (
        <p>No solutions submitted yet.</p>
      ) : (
        <div className="space-y-6">
          {solutions.map((solution) => (
            <div
              key={solution._id}
              className="bg-white p-6 rounded-xl shadow-md border"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-semibold text-lg">
                    {solution.bugSolutionSubmittedId?.firstName}{" "}
                    {solution.bugSolutionSubmittedId?.lastName}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {solution.bugSolutionSubmittedId?.email}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    solution.status === "approved"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {solution.status}
                </span>
              </div>

              <p className="mb-4 text-gray-700">
                Description: {solution.descriptionOfFix}
              </p>
              <p className="mb-4 text-gray-700">Proof: {solution.proof}</p>

              <a
                href={solution.proof}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                View Proof
              </a>

              {bug?.status !== "closed" && solution.status !== "approved" && (
                <button
                  disabled={solution.status === "approved"}
                  onClick={() => handleAcceptSolution(solution._id)}
                  className="block mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor:pointer"
                >
                  Accept Solution
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatorBugDetails;

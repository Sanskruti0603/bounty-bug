import React, { useEffect, useState } from "react";
import axios from "axios";
import GLOBALS from "../constant";
import { useNavigate } from "react-router-dom";

const AllBugs = () => {
  const navigate = useNavigate();
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    try {
      const response = await axios.post(`${GLOBALS.api}/bug/get-all-bugs`, {
        page: 1,
        limit: 10,
      });
      console.log(response.data);
      setBugs(response.data.data.bugs);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch bugs");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading bugs...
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

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-indigo-600">
        Open Bug Bounties
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {bugs.length === 0 ? (
          <p>No bugs available</p>
        ) : (
          bugs.map((bug) => (
            <div
              key={bug._id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
              onClick={() => navigate(`/bug-details/${bug._id}`)}
            >
              <h2 className="text-xl font-semibold mb-2">{bug.title}</h2>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {bug.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-green-600 font-bold">
                  ₹{bug.bountyAmount}
                </span>

                <span
                  className={`px-3 py-1 text-sm rounded-full ${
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
          ))
        )}
      </div>
    </div>
  );
};

export default AllBugs;

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import GLOBALS from "../constant";

const SubmitSolution = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const [solution, setSolution] = useState("");
  const [proof, setProof] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!solution.trim()) {
      alert("Solution cannot be empty");
      return;
    }

    setLoading(true);

    try {
      let bugId = id;
      await axios.post(
        `${GLOBALS.api}/bugSubmit/submit-solution/${bugId}`,
        {
          //   bugId: id,
          descriptionOfFix: solution,
          proof: proof,
        },
        { headers },
      );

      alert("Solution submitted successfully ✅");
      navigate(`/bug-details/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to submit solution ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-indigo-600">
          Submit Solution
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            placeholder="Write your solution here..."
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="w-full border p-3 rounded-lg"
            rows="6"
            required
          />

          <input
            type="text"
            placeholder="Proof (GitHub link / Drive link)"
            value={proof}
            onChange={(e) => setProof(e.target.value)}
            className="w-full border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Solution"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitSolution;

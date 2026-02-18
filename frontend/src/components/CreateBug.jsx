import React, { useState } from "react";
import axios from "axios";
import GLOBALS from "../constant";
import { useNavigate } from "react-router-dom";

const CreateBug = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    bountyAmount: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${GLOBALS.api}/bug/create-bug`, formData, { headers });
      alert("Bug Created Successfully ✅");
      navigate("/all-bugs");
    } catch (error) {
      console.error(error);
      alert("Failed to create bug ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-indigo-600">
          Create New Bug
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Bug Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="description"
            placeholder="Bug Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            rows="4"
            required
          />

          <input
            type="number"
            name="bountyAmount"
            placeholder="Bounty Amount"
            value={formData.bountyAmount}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            {loading ? "Creating..." : "Create Bug"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBug;

import { useState } from "react";
import API from "../api/axiosConfig";

function PostJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await API.post("/jobs", form);

      alert("Job Posted Successfully 🎉");

      setForm({
        title: "",
        company: "",
        location: "",
        salary: ""
      });

    } catch {
      alert("Error posting job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-lg p-8">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Post New Job
        </h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Job Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Java Developer"
          />
        </div>

        {/* Company */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Company Name</label>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Infosys"
          />
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Location</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Hyderabad"
          />
        </div>

        {/* Salary */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">Salary (CTC)</label>
          <input
            type="text"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. 8 LPA"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          {loading ? "Posting..." : "Post Job"}
        </button>

      </div>
    </div>
  );
}

export default PostJob;
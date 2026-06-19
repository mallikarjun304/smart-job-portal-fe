import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

function BrowseJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/jobs?page=0&size=10")
      .then(res => setJobs(res.data.content))
      .catch(err => console.log(err));
  }, []);

const filteredJobs = jobs.filter(job => {
  const title = job.title ? job.title.toLowerCase() : "";
  const company = job.company ? job.company.toLowerCase() : "";
  const searchTerm = search ? search.toLowerCase() : "";

  return (
    title.includes(searchTerm) ||
    company.includes(searchTerm)
  );
});

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">
          Explore Jobs
        </h2>

        <input
          type="text"
          placeholder="Search by title or company..."
          className="p-2 border rounded-lg w-full md:w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Empty State */}
      {filteredJobs.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          <p className="text-xl">No jobs found</p>
        </div>
      )}

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <div
            key={job.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300 border"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {job.title}
            </h3>

            <p className="text-gray-600 mb-1">
              <span className="font-medium">Company:</span> {job.company}
            </p>

            <p className="text-gray-600 mb-4">
              <span className="font-medium">Location:</span> {job.location}
            </p>

            <button
              onClick={() => navigate(`/apply/${job.id}`)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseJobs;
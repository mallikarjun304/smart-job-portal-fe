import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/jobs?page=0&size=12")
      .then((res) => {
        setJobs(res.data.content);
        setLoading(false);
      })
      .catch(() => {
        alert("Unauthorized");
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h2 className="text-3xl font-bold text-center mb-8">
        Available Jobs
      </h2>

      {loading && (
        <p className="text-center text-gray-500">Loading jobs...</p>
      )}

      {!loading && jobs.length === 0 && (
        <p className="text-center text-gray-500">
          No jobs available at the moment.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">
              {job.title}
            </h3>

            <p className="text-gray-600 mb-1">
              <span className="font-medium">Company:</span> {job.company}
            </p>

            {job.location && (
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Location:</span> {job.location}
              </p>
            )}

            {job.salary && (
              <p className="text-green-600 font-medium mt-2">
                ₹ {job.salary}
              </p>
            )}

            <button
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Jobs;
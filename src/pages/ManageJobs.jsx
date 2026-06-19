import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/jobs?page=0&size=50")
      .then(res => {
        setJobs(res.data.content);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const deleteJob = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this job?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/admin/jobs/${id}`);
      setJobs(prevJobs => prevJobs.filter(job => job.id !== id));
    } catch (error) {
      alert("Error deleting job");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-500">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Manage Jobs</h2>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map(job => (
            <div
              key={job.id}
              className="bg-white rounded-lg shadow-md p-6 border hover:shadow-xl transition duration-300"
            >
              <h3 className="text-lg font-semibold mb-2">{job.title}</h3>

              <p className="text-gray-600 mb-1">
                <span className="font-medium">Company:</span> {job.company}
              </p>

              {job.location && (
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">Location:</span> {job.location}
                </p>
              )}

              {job.salary && (
                <p className="text-gray-600 mb-4">
                  <span className="font-medium">Salary:</span> {job.salary}
                </p>
              )}

              <button
                onClick={() => deleteJob(job.id)}
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Delete Job
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageJobs;
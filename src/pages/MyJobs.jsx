import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    API.get("/jobs?page=0&size=20")
      .then(res => setJobs(res.data.content))
      .catch(err => console.log(err));
  }, []);

  const viewApplicants = async (job) => {
    try {
      const res = await API.get(`/applications/job/${job.id}`);
      setApplicants(res.data);
      setSelectedJob(job);
    } catch {
      alert("Error fetching applicants");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h2 className="text-2xl font-bold mb-6">My Posted Jobs</h2>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div
            key={job.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-lg font-bold mb-2">{job.title}</h3>
            <p className="text-gray-600">{job.company}</p>

            <button
              onClick={() => viewApplicants(job)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View Applicants
            </button>
          </div>
        ))}
      </div>

      {/* Applicants Section */}
      {applicants.length > 0 && (
        <div className="mt-10 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">
            Applicants for: {selectedJob?.title}
          </h3>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3 text-left">Applicant Email</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map(app => (
                  <tr key={app.applicationId} className="border-t">
                    <td className="p-3">{app.applicantEmail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}

export default MyJobs;
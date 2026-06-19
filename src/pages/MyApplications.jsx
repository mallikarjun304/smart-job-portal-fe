import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/applications")
      .then(res => setApplications(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          My Applications
        </h2>
        <p className="text-gray-500">
          Track all the jobs you have applied for.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center text-gray-500">
          Loading applications...
        </div>
      )}

      {/* Empty State */}
      {!loading && applications.length === 0 && (
        <div className="bg-white shadow-md rounded-lg p-6 text-center text-gray-600">
          You haven't applied to any jobs yet.
        </div>
      )}

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {applications.map(app => (
          <div
            key={app.id}
            className="bg-white shadow-md rounded-xl p-6 border hover:shadow-xl transition"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {app.jobTitle}
            </h3>

            <p className="text-gray-600 mb-2">
              {app.company}
            </p>

            {/* Optional Status Badge */}
            {app.status && (
              <span className="inline-block bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                {app.status}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyApplications;
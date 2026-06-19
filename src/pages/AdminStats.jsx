import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function AdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/stats")
      .then(res => setStats(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg text-gray-500 animate-pulse">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Admin Dashboard 📊
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Users */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.totalUsers}
          </p>
        </div>

        {/* Total Jobs */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Total Jobs</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats.totalJobs}
          </p>
        </div>

        {/* Total Applications */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Total Applications</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats.totalApplications}
          </p>
        </div>

      </div>

    </div>
  );
}

export default AdminStats;
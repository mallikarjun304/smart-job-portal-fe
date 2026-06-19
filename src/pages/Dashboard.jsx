import { Link, Outlet, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
        
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-8">
            Jobseeker
          </h2>

          <nav className="flex flex-col space-y-4">

          
            <Link
              to="/dashboard/jobs"
              className="px-4 py-2 rounded-lg hover:bg-blue-100 transition"
            >
              Browse Jobs
            </Link>

            <Link
              to="/dashboard/applications"
              className="px-4 py-2 rounded-lg hover:bg-blue-100 transition"
            >
              My Applications
            </Link>

            <Link
              to="/dashboard/profile"
              className="px-4 py-2 rounded-lg hover:bg-blue-100 transition"
            >
              Profile
            </Link>

          </nav>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default Dashboard;
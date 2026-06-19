import { Link, Outlet, useNavigate } from "react-router-dom";

function RecruiterDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">

        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-blue-600">
            Recruiter Panel
          </h2>
        </div>

     <nav className="flex-1 p-4 space-y-3">

  <Link
    to="/recruiter/post-job"
    className="block px-4 py-2 rounded hover:bg-blue-100 transition"
  >
    ➕ Post Job
  </Link>

  <Link
    to="/recruiter/my-jobs"
    className="block px-4 py-2 rounded hover:bg-blue-100 transition"
  >
    📄 My Jobs
  </Link>

</nav>

        <div className="p-4 border-t">
          <button
            onClick={logout}
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default RecruiterDashboard;
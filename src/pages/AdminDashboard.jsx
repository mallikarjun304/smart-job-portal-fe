import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("stats");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col justify-between">

        <div>
          {/* Logo / Title */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-red-600">
              Admin Panel 👑
            </h2>
          </div>

          {/* Menu */}
          <nav className="p-4 space-y-2">

  <Link
    to="/admin/stats"
    onClick={() => setActive("stats")}
    className={`block px-4 py-2 rounded transition ${
      active === "stats"
        ? "bg-red-500 text-white"
        : "text-gray-700 hover:bg-red-100"
    }`}
  >
    Dashboard
  </Link>

  <Link
    to="/admin/users"
    onClick={() => setActive("users")}
    className={`block px-4 py-2 rounded transition ${
      active === "users"
        ? "bg-red-500 text-white"
        : "text-gray-700 hover:bg-red-100"
    }`}
  >
    Manage Users
  </Link>

  <Link
    to="/admin/jobs"
    onClick={() => setActive("jobs")}
    className={`block px-4 py-2 rounded transition ${
      active === "jobs"
        ? "bg-red-500 text-white"
        : "text-gray-700 hover:bg-red-100"
    }`}
  >
    Manage Jobs
  </Link>

</nav>
        </div>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full bg-gray-800 text-white py-2 rounded hover:bg-black transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminDashboard;
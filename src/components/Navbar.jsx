import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let role = null;

  if (token) {
    const decoded = jwtDecode(token);
    role = decoded.role;
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-xl font-bold tracking-wide cursor-pointer"
          onClick={() => navigate("/")}>
        Smart Job Portal
      </h1>

      {/* Navigation Links */}
      <div className="flex items-center space-x-6">

        {!token && (
          <>
            <Link
              to="/"
              className="hover:text-gray-200 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-white text-blue-600 px-4 py-1 rounded-md font-medium hover:bg-gray-100 transition"
            >
              Register
            </Link>
          </>
        )}

        {token && (
          <>
            {/* Role-based Dashboard link */}
            {role === "ROLE_JOBSEEKER" && (
              <Link to="/dashboard/jobs" className="hover:text-gray-200 transition">
                Dashboard
              </Link>
            )}

            {role === "ROLE_RECRUITER" && (
              <Link to="/recruiter/post-job" className="hover:text-gray-200 transition">
                Recruiter
              </Link>
            )}

            {role === "ROLE_ADMIN" && (
              <Link to="/admin/stats" className="hover:text-gray-200 transition">
                Admin
              </Link>
            )}

            {/* Logout Button */}
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
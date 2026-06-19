import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import BrowseJobs from "./pages/BrowseJobs";
import MyApplications from "./pages/MyApplications";
import Profile from "./pages/Profile";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PostJob from "./pages/PostJob";
import MyJobs from "./pages/MyJobs";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStats from "./pages/AdminStats";
import ManageUsers from "./pages/ManageUsers";
import ManageJobs from "./pages/ManageJobs";
import Apply from "./pages/Apply";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />

        {/* Jobseeker Dashboard */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute role="ROLE_JOBSEEKER">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="jobs" element={<BrowseJobs />} />
          <Route path="applications" element={<MyApplications />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Recruiter */}
        <Route
          path="/recruiter/*"
          element={
            <ProtectedRoute role="ROLE_RECRUITER">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="post-job" element={<PostJob />} />
          <Route path="my-jobs" element={<MyJobs />} />
        </Route>

        {/* Admin */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute role="ROLE_ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="stats" element={<AdminStats />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="jobs" element={<ManageJobs />} />
        </Route>

        {/* Apply Page */}
        <Route
          path="/apply/:jobId"
          element={
            <ProtectedRoute role="ROLE_JOBSEEKER">
              <Apply />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
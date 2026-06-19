import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

function Apply() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!resume) {
      alert("Please upload resume (PDF)");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      setLoading(true);

      await API.post(`/applications/${jobId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/dashboard/applications");

    } catch (error) {
      alert("Error applying. Maybe already applied.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Apply for Job
        </h2>

        {/* File Upload Box */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500 transition">
          <span className="text-gray-500 mb-2">
            Upload Resume (PDF only)
          </span>

          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => setResume(e.target.files[0])}
          />
        </label>

        {/* Show Selected File */}
        {resume && (
          <p className="mt-3 text-sm text-green-600 text-center">
            Selected: {resume.name}
          </p>
        )}

        {/* Submit Button */}
        <button
          onClick={handleApply}
          disabled={loading}
          className={`w-full mt-6 py-2 rounded-lg text-white font-semibold transition
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>

        {/* Cancel Button */}
        <button
          onClick={() => navigate(-1)}
          className="w-full mt-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          Cancel
        </button>

      </div>
    </div>
  );
}

export default Apply;
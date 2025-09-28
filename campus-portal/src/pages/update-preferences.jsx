import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import companies from "../data/Companies";

export default function UpdatePreferences() {
  const [form, setForm] = useState({
    internship: "",
    sector: "",
    resume: null,
  });
  const [error, setError] = useState("");

  // Extract unique job roles from companies
  const uniqueSectors = [...new Set(companies.map((c) => c.job_role))];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("student")) || {};
    setForm({
      internship: stored.internship || "",
      sector: stored.sector || "",
      resume: stored.resume || null,
    });
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setForm({ ...form, resume: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.internship === "" || parseInt(form.internship) < 0) {
      setError("Number of internships must be 0 or more.");
      return;
    }
    if (!form.sector) {
      setError("Please select a sector of interest.");
      return;
    }

    // Update localStorage (placeholder for backend)
    const stored = JSON.parse(localStorage.getItem("student")) || {};
    const updated = { ...stored, ...form };
    if (form.resume) updated.resumeName = form.resume.name;
    localStorage.setItem("student", JSON.stringify(updated));

    alert(
      "Preferences updated! New company suggestions will reflect accordingly."
    );
  };

  return (
    <div className="p-6 md:p-12 min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full"
      >
        <h1 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Update Preferences
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-600 font-medium">{error}</p>}

          <div>
            <label className="block font-medium text-gray-700">
              Number of Internships
            </label>
            <input
              type="number"
              name="internship"
              value={form.internship}
              onChange={handleChange}
              placeholder="e.g. 2"
              className="border p-2 rounded w-full"
              min={0}
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700">
              Sector of Interest
            </label>
            <select
              name="sector"
              value={form.sector}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Select a sector --</option>
              {uniqueSectors.map((role, idx) => (
                <option key={idx} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Upload Resume
              </label>
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                className="w-full text-sm text-gray-700
      file:mr-4 file:py-2 file:px-4
      file:rounded-full file:border-0
      file:text-sm file:font-semibold
      file:bg-purple-50 file:text-purple-700
      hover:file:bg-purple-100
      cursor-pointer"
              />
              {form.resume && (
                <p className="text-xs text-gray-500 mt-1 italic">
                  Selected: {form.resume.name}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition w-full"
          >
            Update Preferences
          </button>
        </form>
      </motion.div>
    </div>
  );
}

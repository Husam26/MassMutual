import { useState } from "react";
import { useNavigate } from "react-router-dom";
import companies from "../data/Companies";

export default function Registration() {
  const navigate = useNavigate();
  const storedStudent = JSON.parse(localStorage.getItem("student")) || {};

  const [form, setForm] = useState({
    year: storedStudent.year || "",
    semester: storedStudent.semester || "",
    branch: storedStudent.branch || "",
    cgpa: storedStudent.cgpa || "",
    backlogs: storedStudent.backlogs ?? "",
    internship: "",
    sector: "",
    resume: null,
  });

  const jobRoles = [...new Set(companies.map((c) => c.job_role))];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      const file = files[0];
      if (file && file.type !== "application/pdf") {
        alert("Only PDF files are allowed.");
        return;
      }
      setForm((prev) => ({ ...prev, resume: file }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  // ✅ Internship validation
  const internshipCount = parseInt(form.internship);
  if (
    isNaN(internshipCount) ||
    internshipCount < 0 ||
    !/^\d+$/.test(form.internship)
  ) {
    alert("Please enter a valid non-negative number for internships.");
    return;
  }

  // ✅ Resume validation
  if (!form.resume) {
    alert("Please upload your resume in PDF format.");
    return;
  }

  // ✅ Save to localStorage
  localStorage.setItem(
    "student",
    JSON.stringify({ ...form, resume: form.resume.name })
  );
  localStorage.setItem("isRegistered", JSON.stringify(true));

  navigate("/companies-for-you");
};


  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lvh">
        <h2 className="text-2xl font-extrabold text-center text-purple-800">
          Student Registration
        </h2>
        <p className="text-gray-500 text-center mb-6 text-sm">
          Fill in your details to get personalized company suggestions
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Read-only fields */}
          {["year", "semester", "branch", "cgpa", "backlogs"].map((field) => (
            <div key={field}>
              <label className="block font-medium text-gray-700 capitalize">
                {field}
              </label>
              <input
                name={field}
                value={form[field]}
                readOnly
                className="border border-gray-300 rounded-lg p-3 w-full bg-gray-100 cursor-not-allowed text-gray-600"
              />
            </div>
          ))}

          {/* Editable fields */}
          <div>
            <label className="block font-medium text-gray-700">
              Number of Internships
            </label>
            <input
              name="internship"
              placeholder="e.g. 2"
              value={form.internship}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 outline-none transition"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700">
              Preferred Job Role
            </label>
            <select
              name="sector"
              value={form.sector}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 outline-none transition"
            >
              <option value="">-- Select Job Role --</option>
              {jobRoles.map((role, idx) => (
                <option key={idx} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          {/* Upload Resume */}
          <div>
            <label className="block font-medium text-gray-700">
              Upload Resume (PDF Only)
            </label>
            <input
              type="file"
              name="resume"
              accept="application/pdf"
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition transform hover:scale-[1.02]"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

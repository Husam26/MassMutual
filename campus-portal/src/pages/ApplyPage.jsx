import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import companies from "../data/Companies";
import { motion } from "framer-motion";

export default function ApplyPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [company, setCompany] = useState(null);

  useEffect(() => {
    const found = companies.find((c) => c.application_code === code);
    setCompany(found);
  }, [code]);

  const handleConfirm = () => {
    // Save applied company in localStorage
    const applied = JSON.parse(localStorage.getItem("appliedCompanies")) || [];
    if (!applied.includes(code)) {
      applied.push(code);
      localStorage.setItem("appliedCompanies", JSON.stringify(applied));
    }
    setConfirmed(true);
  };

  if (!company) {
    return (
      <div className="p-10 text-center text-red-600 font-bold text-xl">
        Company not found!
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-2xl rounded-2xl max-w-lg w-full p-8 text-center"
      >
        {!confirmed ? (
          <>
            <h1 className="text-2xl font-bold text-purple-700 mb-4">
              Confirm Application
            </h1>
            <p className="text-gray-600 mb-6">
              Are you sure you want to apply for{" "}
              <span className="font-semibold text-purple-600">{company.job_role}</span>{" "}
              at{" "}
              <span className="font-semibold text-purple-600">{company.company_name}</span>?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={handleConfirm}
                className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition"
              >
                Yes, Apply
              </button>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="text-green-500 text-6xl mb-4"
            >
              ✅
            </motion.div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Application Submitted!
            </h2>
            <p className="text-gray-600 mb-6">
              Your application for{" "}
              <span className="font-semibold text-purple-600">{company.job_role}</span>{" "}
              at <span className="font-semibold text-purple-600">{company.company_name}</span>{" "}
              has been submitted successfully.
            </p>

            <Link
              to="/companies-for-you"
              className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition"
            >
              Back to Companies
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}

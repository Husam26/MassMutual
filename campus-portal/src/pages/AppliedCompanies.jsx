import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AppliedCompanies() {
  const [applied, setApplied] = useState([]);

  useEffect(() => {
    // Local storage me save hai (temporary frontend only)
    const stored = JSON.parse(localStorage.getItem("appliedCompanies")) || [];
    setApplied(stored);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-purple-700 mb-4">
        Applied Companies
      </h1>

      {applied.length === 0 ? (
        <p className="text-gray-600">You haven’t applied to any companies yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applied.map((company, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white shadow-md rounded-xl p-4"
            >
              <h2 className="text-lg font-bold text-purple-800">
                {company.company_name}
              </h2>
              <p className="text-gray-600">Role: {company.job_role}</p>
              <p className="text-gray-500 text-sm">
                Applied On: {new Date(company.appliedDate).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

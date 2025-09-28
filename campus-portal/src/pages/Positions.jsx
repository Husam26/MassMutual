import { Link } from "react-router-dom";
import { jobs } from "../data";

export default function Positions() {
  const student = JSON.parse(localStorage.getItem("student"));
  const filteredJobs = jobs.filter(
    (job) =>
      job.branch.toLowerCase() === student.branch.toLowerCase() ||
      job.sector.toLowerCase() === student.sector.toLowerCase()
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Open Positions</h2>
      {filteredJobs.map((job) => (
        <div key={job.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{job.company} - {job.role}</h3>
          <Link to={`/positions/${job.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

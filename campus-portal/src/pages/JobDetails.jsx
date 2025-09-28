import { useParams, useNavigate } from "react-router-dom";
import { jobs } from "../data";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === parseInt(id));

  const handleApply = () => {
    const token = "TOKEN-" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("token", token);
    navigate("/confirmation");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{job.company} - {job.role}</h2>
      <p>{job.description}</p>
      <button onClick={handleApply}>Apply</button>
    </div>
  );
}

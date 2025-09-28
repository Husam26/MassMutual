export default function Confirmation() {
  const token = localStorage.getItem("token");
  return (
    <div style={{ padding: "20px" }}>
      <h2>Application Submitted ✅</h2>
      <p>Your Reference ID: <b>{token}</b></p>
    </div>
  );
}

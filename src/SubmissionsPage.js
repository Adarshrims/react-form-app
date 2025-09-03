import React, { useEffect, useState } from "react";
import formConfig from "./config";
import "./App.css";

function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("submissions")) || [];
    setSubmissions(saved);
  }, []);

  const headers = Object.values(formConfig);

  return (
    <div className="table-container">
      <h2>All Submissions</h2>

      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              {headers.map((label, idx) => (
                <th key={idx}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {submissions.map((sub) => (
              <tr key={sub.id}>
                <td>{sub.id}</td>
                <td>{sub.name}</td>
                <td>{sub.email}</td>
                <td>{sub.age}</td>
                <td>{sub.gender}</td>
                <td>{sub.role}</td>
                <td>{sub.skills.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SubmissionsPage;

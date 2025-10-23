import React, { useEffect, useState } from "react";

function LoanApproval() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/loans")
      .then((res) => res.json())
      .then((data) => setLoans(data))
      .catch((err) => console.error("Error loading loans:", err));
  }, []);

  function handleApprove(id) {
    fetch(`http://localhost:3001/loans/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Approved" }),
    })
      .then((res) => res.json())
      .then(() => alert("Loan approved successfully"))
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2 className="text-primary mb-4">Loan Approval Center</h2>
      {loans.length === 0 ? (
        <p className="text-muted">No loan applications found.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.clientName}</td>
                <td>Ksh {loan.amount}</td>
                <td>{loan.status}</td>
                <td>
                  {loan.status !== "Approved" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleApprove(loan.id)}
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LoanApproval;

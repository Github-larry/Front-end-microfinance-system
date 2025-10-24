// import React, { useEffect, useState } from "react";

// function LoanList() {
//   const [loans, setLoans] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:3001/loans")
//       .then((res) => res.json())
//       .then((data) => setLoans(data))
//       .catch((err) => console.error("Error loading loans:", err));
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h2 className="text-center mb-4 text-primary">Loan Management</h2>
//       <table className="table table-striped table-hover shadow">
//         <thead className="table-dark">
//           <tr>
//             <th>Client Name</th>
//             <th>Amount</th>
//             <th>Interest Rate</th>
//             <th>Duration (Months)</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {loans.map((loan) => (
//             <tr key={loan.id}>
//               <td>{loan.client}</td>
//               <td>${loan.amount}</td>
//               <td>{loan.interest}%</td>
//               <td>{loan.duration}</td>
//               <td>
//                 <span
//                   className={
//                     loan.status === "Approved"
//                       ? "badge bg-success"
//                       : loan.status === "Pending"
//                       ? "badge bg-warning text-dark"
//                       : "badge bg-danger"
//                   }
//                 >
//                   {loan.status}
//                 </span>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default LoanList;

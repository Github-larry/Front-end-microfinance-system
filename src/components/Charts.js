import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

function Charts() {
  // Sample Data for demonstration
  const loanData = [
    { month: "Jan", disbursed: 4000, repaid: 2400 },
    { month: "Feb", disbursed: 3000, repaid: 2210 },
    { month: "Mar", disbursed: 5000, repaid: 2900 },
    { month: "Apr", disbursed: 4780, repaid: 3500 },
    { month: "May", disbursed: 5890, repaid: 4300 },
    { month: "Jun", disbursed: 6390, repaid: 4800 },
  ];

  const clientGrowth = [
    { month: "Jan", clients: 10 },
    { month: "Feb", clients: 20 },
    { month: "Mar", clients: 35 },
    { month: "Apr", clients: 50 },
    { month: "May", clients: 70 },
    { month: "Jun", clients: 85 },
  ];

  return (
    <div className="row">
      {/* Loan Performance Line Chart */}
      <div className="col-lg-8 mb-4">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h5 className="card-title text-secondary fw-semibold mb-3">
              Loan Performance
            </h5>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={loanData}>
                <Line type="monotone" dataKey="disbursed" stroke="#007bff" />
                <Line type="monotone" dataKey="repaid" stroke="#28a745" />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Client Growth Bar Chart */}
      <div className="col-lg-4 mb-4">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h5 className="card-title text-secondary fw-semibold mb-3">
              New Clients Growth
            </h5>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={clientGrowth}>
                <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="clients" fill="#17a2b8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;

import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import SummaryCard from "./SummaryCard";
import { Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Dashboard.css";
import "./About"



function Dashboard() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      {/* 🧭 Sidebar Section */}
      <Sidebar />

      {/* 📊 Main Content */}
      <div className="flex-grow-1">
        {/* 🔝 Header */}
        <Header />

        {/* 📈 Dashboard Body */}
        <div className="container-fluid p-4">
          {/* 👋 Welcome Message */}
          <div className="mb-4">
            <h4 className="fw-bold text-secondary">Welcome</h4>
            <p className="text-muted">
              Here's an overview of your financial performance and client activity today.
            </p>
          </div>
          {/* Quick Navigation Buttons */}
          <div className="mb-4">
            <a href="/loan-approval" className="btn btn-outline-primary me-2">
              Manage Loans
            </a>
            <a href="/clients" className="btn btn-outline-secondary me-2">
              View Clients
            </a>
            <a href="/add-client" className="btn btn-outline-success">
              Add Client
            </a>
          </div>



          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <SummaryCard title="Total Clients" value="245" icon="bi-people" color="#e3f2fd" />
            </div>
            <div className="col-md-3">
              <SummaryCard title="Active Loans" value="132" icon="bi-cash-stack" color="#fff3e0" />
            </div>
            <div className="col-md-3">
              <SummaryCard title="Pending Approvals" value="18" icon="bi-hourglass-split" color="#fce4ec" />
            </div>
            <div className="col-md-3">
              <SummaryCard title="Total Balance" value="$85,430" icon="bi-wallet2" color="#e8f5e9" />
            </div>
          </div>

          {/* 📊 Analytics Area */}
          <div className="row">
            <div className="col-lg-8 mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <h5 className="card-title fw-semibold text-secondary mb-3">Loan Performance</h5>
                  <div
                    style={{
                      height: "250px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color: "#aaa",
                    }}
                  >


                  </div>
                </Card.Body>
              </Card>
            </div>

            <div className="col-lg-4 mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <h5 className="card-title fw-semibold text-secondary mb-3">Recent Clients</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">Evelyn Cheptoo — $1,200 loan</li>
                    <li className="list-group-item">Domnic Solanke — $850 loan</li>
                    <li className="list-group-item">Brian Otieno — $500 loan</li>
                    <li className="list-group-item">Grace Wanjiru — $1,000 loan</li>
                  </ul>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


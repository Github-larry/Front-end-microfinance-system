// src/components/Dashboard.js
import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import SummaryCard from "./SummaryCard";
import { Container, Row, Col } from "react-bootstrap";

function Dashboard() {
  return (
    <div>
      <Sidebar />
      <Header />
      <div style={{ marginLeft: "240px", marginTop: "80px" }}>
        <Container fluid>
          <h2 className="mb-4">Dashboard Overview</h2>
          <Row className="g-3 mb-4">
            <Col md={3}>
              <SummaryCard title="Total Clients" value="120" icon="👥" />
            </Col>
            <Col md={3}>
              <SummaryCard title="Active Loans" value="85" icon="💳" />
            </Col>
            <Col md={3}>
              <SummaryCard title="Pending Loans" value="12" icon="⏳" />
            </Col>
            <Col md={3}>
              <SummaryCard title="Total Revenue" value="$320,000" icon="💰" />
            </Col>
          </Row>

          <h4 className="mb-3">Recent Activities</h4>
          <div className="p-4 bg-light rounded shadow-sm">
            <p>✔️ Loan approved for John Doe - $2,000</p>
            <p>✔️ Payment received from Jane Smith - $500</p>
            <p>⚠️ Pending review: Peter’s loan application</p>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Dashboard;

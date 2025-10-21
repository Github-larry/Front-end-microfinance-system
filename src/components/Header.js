// src/components/Header.js
import React from "react";
import { Navbar, Form, FormControl, Button } from "react-bootstrap";

function Header() {
  return (
    <Navbar bg="light" className="px-4 shadow-sm" style={{ marginLeft: "240px" }}>
      <Form className="d-flex w-50">
        <FormControl type="search" placeholder="Search clients or loans..." className="me-2" />
        <Button variant="outline-primary">Search</Button>
      </Form>
      <div className="ms-auto d-flex align-items-center">
        <span className="me-3">Welcome, Admin</span>
        <img
          src="https://via.placeholder.com/40"
          alt="User"
          className="rounded-circle border"
        />
      </div>
    </Navbar>
  );
}

export default Header;

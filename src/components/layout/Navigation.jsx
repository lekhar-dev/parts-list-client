
import React, { useState, useEffect } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const handleLogin = () => {
      const storedUser = sessionStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener("authChange", handleLogin);

    return () => {
      window.removeEventListener("authChange", handleLogin);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);

    window.dispatchEvent(new Event("authChange"));

    navigate("/");
};

  return (
    <Navbar bg="light" variant="light" expand="lg" className="shadow-sm">
  <Container>
    <Navbar.Brand as={NavLink} to="/">
      PLM System
    </Navbar.Brand>

    <Navbar.Toggle aria-controls="main-navbar" />

    <Navbar.Collapse id="main-navbar">
      <Nav className="me-auto">
        <Nav.Link as={NavLink} to="/">
          Home
        </Nav.Link>

        {user && (
          <>
            <Nav.Link as={NavLink} to="/parts">
              Parts
            </Nav.Link>

            {/* <Nav.Link as={NavLink} to="/users">
              Users
            </Nav.Link> */}
          </>
        )}
      </Nav>

      <Nav className="align-items-center">
        {user ? (
          <>
            <Navbar.Text className="me-3 text-dark">
              Welcome, <strong>{user.name}</strong>
            </Navbar.Text>

            <Button variant="outline-dark" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <Button
            as={NavLink}
            to="/login"
            variant="outline-dark"
            className="me-2"
          >
            Login
          </Button>
        )}
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>
  );
};

export default Navigation;

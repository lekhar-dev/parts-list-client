import React, { useState, useEffect } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      const storedUser = sessionStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleAuthChange = () => {
      try {
        const storedUser = sessionStorage.getItem("user");
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("authChange", handleAuthChange);

    return () => {
      window.removeEventListener("authChange", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);
    window.dispatchEvent(new Event("authChange"));

    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      className="py-3"
      style={{
        borderBottom: "1px solid #E5DFD2"
      }}
    >
      <Container>
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="fw-bold fs-4 me-5"
          style={{ color: "#39352E" }}
        >
          <span style={{ color: "#A88632" }}>PLM</span>
          <span className="ms-1">System</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar"
          style={{ borderColor: "#B8AE9A" }}
        />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto gap-lg-2">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className="px-3 rounded"
              style={({ isActive }) => ({
                color: isActive ? "#967326" : "#5C574D",
                fontWeight: isActive ? "600" : "500",
                backgroundColor: isActive ? "#EAE2CF" : "transparent"
              })}
            >
              Home
            </Nav.Link>

            {user && (
              <Nav.Link
                as={NavLink}
                to="/parts"
                className="px-3 rounded"
                style={({ isActive }) => ({
                  color: isActive ? "#967326" : "#5C574D",
                  fontWeight: isActive ? "600" : "500",
                  backgroundColor: isActive ? "#EAE2CF" : "transparent"
                })}
              >
                Parts
              </Nav.Link>
            )}
          </Nav>

          <Nav className="align-items-lg-center gap-3 mt-3 mt-lg-0">
            {user ? (
              <>
                <Navbar.Text style={{ color: "#5C574D" }}>
                  Welcome,{" "}
                  <strong style={{ color: "#967326" }}>
                    {user.name}
                  </strong>
                </Navbar.Text>

                <Button
                  size="sm"
                  className="px-3 rounded-pill fw-semibold"
                  onClick={handleLogout}
                  style={{
                    backgroundColor: "#A88632",
                    borderColor: "#A88632",
                    color: "#FFFFFF"
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                as={NavLink}
                to="/login"
                size="sm"
                className="px-4 rounded-pill fw-semibold"
                style={{
                  backgroundColor: "#A88632",
                  borderColor: "#A88632",
                  color: "#FFFFFF"
                }}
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

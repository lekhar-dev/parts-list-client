
import Navigation from "./Navigation";
import { Container, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import React, { useState, useEffect } from "react";

s

const Home = () => {
    const [user, setUser] = useState(() => {
  const storedUser = sessionStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});

useEffect(() => {
  const handleAuthChange = () => {
    const storedUser = sessionStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  };

  window.addEventListener("authChange", handleAuthChange);

  return () => {
    window.removeEventListener("authChange", handleAuthChange);
  };
}, []);
  return (
    <>
      <Navigation />

      <Container
        fluid
        className="p-0"
        style={{
          minHeight: "100vh",
          backgroundImage: "url('/homebg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.55)",
          }}
        />

        {/* Main content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            color: "white",
            padding: "30px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: "800",
              letterSpacing: "2px",
              marginBottom: "20px",
            }}
          >
            Design. Build. Innovate.
          </h1>

          <h4
            style={{
              fontWeight: "300",
              lineHeight: "1.6",
              marginBottom: "35px",
            }}
          >
            Manage every part, process, and product.
            <br />
            Everything you need, all in one place.
          </h4>

          {!user && (
  <Button
    as={NavLink}
    to="/auth/register"
    variant="primary"
    size="lg"
    className="px-5 py-3 fw-bold"
  >
    Register Now
  </Button>
)}
        </div>
      </Container>
    </>
  );
};

export default Home;

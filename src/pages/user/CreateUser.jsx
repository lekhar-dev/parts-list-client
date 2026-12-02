
import Layout from "../../components/layout/Layout";
import { firstUpperCase } from "../../helpers/string.helper";
import * as userService from "../../services/user.service";
import React, { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitForm = async (event) => {
    event.preventDefault();

    const payload = {
      name,
      email,
      password,
    };

    try {
      const response = await userService.createUser(payload);

      if (response?.status) {
        const userName = response?.user?.name;

        toast.success(
          response?.message || `User ${userName} has been created!`
        );

        // Clear states
        setName("");
        setEmail("");
        setPassword("");
      } else {
        toast.warn(response?.message || "Registration failed.");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.errors?.body?.[0]?.message ||
        "An error has occurred.";

      toast.error(firstUpperCase(message));
    }
  };

  return (
    <Layout>
      <h3 className="text-center mb-4">Create Account</h3>

      <Row className="justify-content-center">
        <Col lg={6}>
          <Form onSubmit={submitForm}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                minLength={2}
                maxLength={20}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                maxLength={100}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                minLength={8}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Form.Text className="text-muted">
                Password must be at least 8 characters long.
              </Form.Text>
            </Form.Group>

            <Button variant="primary" type="submit">
              Register
            </Button>
          </Form>
        </Col>
      </Row>
    </Layout>
  );
};

export default CreateUser;

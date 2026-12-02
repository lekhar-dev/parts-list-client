
import Layout from "../../components/layout/Layout";
import { firstUpperCase } from "../../helpers/string.helper";
import * as userService from "../../services/user.service";
import { useEffect, useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { NavLink, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditUser = () => {
  const { userId } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const populateUserFields = async () => {
    try {
      const response = await userService.retrieveUser(userId);
      const user = response?.user || response;

      setName(user.name);
      setEmail(user.email);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Failed to retrieve user details.";

      toast.error(firstUpperCase(message));
      window.location.href = "/users";
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();

    const payload = {
      name,
      email,
    };

    try {
      const response = await userService.editUser(userId, payload);

      if (response?.status) {
        const userName = response?.user?.name || name;

        toast.success(
          response?.message || `${userName} has been updated.`
        );
      } else {
        toast.warn(
          response?.message || "The user couldn't be updated."
        );
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.errors?.body?.[0]?.message ||
        "An error has occurred.";

      toast.error(firstUpperCase(message));
    }
  };

  useEffect(() => {
    populateUserFields();
  }, [userId]);

  return (
    <Layout>
      <h3 className="text-center">Edit User</h3>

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

            <Button variant="primary" type="submit" className="m-1">
              Update
            </Button>

            <Button
              variant="danger"
              as={NavLink}
              to={`/remove/${userId}`}
              className="m-1"
            >
              Remove
            </Button>
          </Form>
        </Col>
      </Row>
    </Layout>
  );
};

export default EditUser;

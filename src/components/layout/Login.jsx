
import Layout from "./Layout";
import { firstUpperCase } from "../../helpers/string.helper";
import * as userService from "../../services/user.service";
import React, { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitForm = async (event) => {
        event.preventDefault();

        const payload = {
            email,
            password,
        };

        try {
            const response = await userService.loginUser(payload);

            if (response?.token) {
                // Store authentication details
                sessionStorage.setItem("token", response.token);
                sessionStorage.setItem(
                    "user",
                    JSON.stringify(response.user)
                );

                // Notify other components that authentication changed
                window.dispatchEvent(new Event("authChange"));

                toast.success(`Welcome, ${response.user.name}!`);

                navigate("/parts");
            } else {
                toast.warn("Unable to log in.");
            }
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.errors?.body?.[0]?.message ||
                "Invalid email or password.";

            toast.error(firstUpperCase(message));
        }
    };

    return (
        <Layout>
             
            <h3 className="text-center mb-4">
                Login to Your Account
            </h3>

            <Row className="justify-content-center">
                <Col lg={5}>
                    <Form onSubmit={submitForm}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Enter your email"
                                value={email}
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
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Button
                            variant="primary"
                            type="submit"
                            className="w-100"
                        >
                            Login
                        </Button>

                        <p className="text-center mt-3">
                            Don't have an account?{" "}
                            <NavLink to="/auth/register">
                                Register here
                            </NavLink>
                        </p>
                    </Form>
                </Col>
            </Row>
        </Layout>
    );
};

export default Login;

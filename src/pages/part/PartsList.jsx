
import Layout from "../../components/layout/Layout";
import PartCard from "../../components/part/PartCard";
import * as partService from "../../services/part.service";
import React, { useEffect, useState } from "react";
import { Button, Col, Row, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { List } from "react-content-loader";

const PartsList = () => {
    const [parts, setParts] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [lifecycleFilter, setLifecycleFilter] = useState("");

    const navigate = useNavigate();

    const fetchParts = async () => {
        try {
            setIsLoading(true);
            setErrorMessage(null);

            const response = await partService.retrieveAllParts();

            setParts(Array.isArray(response) ? response : []);
        } catch (error) {
            if (error?.response?.status === 404) {
                setParts([]);
            } else {
                setErrorMessage(
                    error?.response?.data?.message ??
                    "Error while connecting to the server"
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchParts();
    }, []);

    const filteredParts = parts.filter((part) => {
        const search = searchTerm.toLowerCase();

        const matchesSearch =
            part.partNumber?.toLowerCase().includes(search) ||
            part.name?.toLowerCase().includes(search);

        const matchesLifecycle =
            lifecycleFilter === "" ||
            part.lifecycle === lifecycleFilter;

        return matchesSearch && matchesLifecycle;
    });

    return (
        <Layout>
            <h4 className="text-center mb-4">Parts Management</h4>

            <Row className="mb-3 align-items-end">
                <Col md={5}>
                    <Form.Group>
                        <Form.Label>Search Parts</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Search by part number or name"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Form.Group>
                </Col>

                <Col md={4}>
                    <Form.Group>
                        <Form.Label>Filter by Lifecycle</Form.Label>
                        <Form.Select
                            value={lifecycleFilter}
                            onChange={(e) =>
                                setLifecycleFilter(e.target.value)
                            }
                        >
                            <option value="">All Lifecycle Stages</option>
                            <option value="Prototype">Prototype</option>
                            <option value="Production">Production</option>
                            <option value="Obsolete">Obsolete</option>
                        </Form.Select>
                    </Form.Group>
                </Col>

                <Col md={3} className="text-md-end mt-3 mt-md-0">
                    <Button
                        variant="primary"
                        onClick={() => navigate("/create-part")}
                    >
                        + Add Part
                    </Button>
                </Col>
            </Row>

            {isLoading ? (
                <div className="text-center">
                    <List />
                </div>
            ) : errorMessage ? (
                <h5 className="text-center text-danger fw-bold">
                    {errorMessage}
                </h5>
            ) : filteredParts.length === 0 ? (
                <h5 className="text-center text-muted mt-4">
                    {parts.length === 0
                        ? "No parts found."
                        : "No parts match your search."}
                </h5>
            ) : (
                <Row className="justify-content-center">
                    {filteredParts.map((part) => (
                        <Col key={part.id} lg={4} md={6} className="p-2">
                            <PartCard part={part} />
                        </Col>
                    ))}
                </Row>
            )}
        </Layout>
    );
};

export default PartsList;

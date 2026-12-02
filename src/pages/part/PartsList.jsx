
import Layout from "../../components/layout/Layout";
import * as partService from "../../services/part.service";
import React, { useEffect, useState } from "react";
import {
    Button,
    Col,
    Row,
    Form,
    Table,
    Badge
} from "react-bootstrap";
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

    const getLifecycleVariant = (lifecycle) => {
        switch (lifecycle) {
            case "Prototype":
                return "info";
            case "Production":
                return "success";
            case "Obsolete":
                return "secondary";
            default:
                return "dark";
        }
    };

    return (
        <Layout>
   <h4
                    className="text-center mb-4 fw-bold"
                    style={{ color: "#39352E" }}
                >
                    Parts Management
                </h4>
            {/* Search, Filter and Add Part */}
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
                            onClick={() => navigate("/create-part")}
                            style={{
                                backgroundColor: "#A88632",
                                borderColor: "#A88632",
                                color: "#FFFFFF",
                                fontWeight: "600"
                            }}
                        >
                            + Add Part
                        </Button>
                </Col>
            </Row>

            {/* Parts Table */}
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
                <Table responsive striped bordered hover
                    className="align-middle text-center">

                    <thead className="table-dark">
                        <tr>
                            <th>Part Number</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Revision</th>
                            <th>Lifecycle</th>
                            <th>Unit Cost</th>
                            <th>Supplier</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredParts.map((part) => (
                            <tr
    key={part.id}
    onClick={() => navigate(`/parts/${part.id}`)}
    style={{ cursor: "pointer" }}
>
                                <td className="fw-bold">
                                    {part.partNumber}
                                </td>

                                <td>{part.name}</td>

                                <td>{part.category}</td>

                                <td>{part.revision}</td>

                                <td>
                                    <Badge bg={getLifecycleVariant(part.lifecycle)}>
                                        {part.lifecycle}
                                    </Badge>
                                </td>

                                <td>
                                    {Number(part.unitCost).toFixed(2)}
                                </td>

                                <td>{part.supplier || "-"}</td>

                               <td>
    <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap">
        <Button
            size="sm"
            variant="outline-warning"
            className="px-3"
            onClick={(e) => {
                e.stopPropagation();
                navigate(`/edit-part/${part.id}`);
            }}
        >
            Edit
        </Button>

        {part.lifecycle === "Prototype" && (
            <Button
                size="sm"
                variant="outline-danger"
                className="px-3"
                onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/remove-part/${part.id}`);
                }}
            >
                Delete
            </Button>
        )}
    </div>
</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Layout>
    );
};

export default PartsList;

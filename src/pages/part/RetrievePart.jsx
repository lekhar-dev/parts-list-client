
import Layout from "../../components/layout/Layout";
import * as partService from "../../services/part.service";
import React, { useEffect, useState } from "react";
import {
    Card,
    Col,
    Row,
    Badge,
    Accordion,
    Spinner,
    Table
} from "react-bootstrap";
import { useParams } from "react-router-dom";

const RetrievePart = () => {
    const { partId } = useParams();

    const [isLoading, setIsLoading] = useState(true);
    const [part, setPart] = useState(null);

    const [history, setHistory] = useState([]);
    const [isHistoryLoading, setIsHistoryLoading] = useState(true);
    const [historyError, setHistoryError] = useState(null);

    const fetchPart = async () => {
        try {
            setIsLoading(true);

            const response = await partService.retrievePart(partId);

            setPart(response);
        } catch (err) {
            console.error("Failed to retrieve part:", err);
            setPart(null);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchPartHistory = async () => {
        try {
            setIsHistoryLoading(true);
            setHistoryError(null);

            const response = await partService.retrievePartHistory(partId);

            setHistory(response?.history || []);
        } catch (err) {
            console.error("Failed to retrieve part history:", err);

            setHistoryError(
                err?.response?.data?.message ||
                "Unable to retrieve revision history."
            );
        } finally {
            setIsHistoryLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString();
    };

    useEffect(() => {
        fetchPart();
        fetchPartHistory();
    }, [partId]);

    return (
        <Layout>
            {isLoading ? (
                <div className="text-center mt-4">
                    <Spinner animation="border" />
                    <p className="mt-2">Loading part...</p>
                </div>
            ) : part ? (
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <h3 className="text-center mb-3">
                            {part.name}
                        </h3>

                        {/* Part Details */}
                        <Card className="mb-4">
                            <Card.Body>
                                <div className="text-center mb-3">
                                    <h5>{part.partNumber}</h5>

                                    <Badge bg="primary" className="m-1">
                                        {part.category}
                                    </Badge>

                                    <Badge bg="success" className="m-1">
                                        {part.lifecycle}
                                    </Badge>
                                </div>

                                <hr />

                                <p>
                                    <strong>Part Number:</strong>{" "}
                                    {part.partNumber}
                                </p>

                                <p>
                                    <strong>Name:</strong>{" "}
                                    {part.name}
                                </p>

                                <p>
                                    <strong>Description:</strong>{" "}
                                    {part.description || "No description available"}
                                </p>

                                <p>
                                    <strong>Category:</strong>{" "}
                                    {part.category}
                                </p>

                                <p>
                                    <strong>Revision:</strong>{" "}
                                    {part.revision}
                                </p>

                                <p>
                                    <strong>Lifecycle:</strong>{" "}
                                    {part.lifecycle}
                                </p>

                                <p>
                                    <strong>Unit Cost:</strong>{" "}
                                    {part.unitCost != null
                                        ? Number(part.unitCost).toFixed(2)
                                        : "Not specified"}
                                </p>

                                <p>
                                    <strong>Supplier:</strong>{" "}
                                    {part.supplier || "Not specified"}
                                </p>

                                <hr />

                                <h5 className="mb-3">
                                    Audit Information
                                </h5>

                                <p>
                                    <strong>Created By:</strong>{" "}
                                    {part.createdByName || "Not recorded"}
                                </p>

                                <p>
                                    <strong>Created At:</strong>{" "}
                                    {formatDate(part.createdAt)}
                                </p>

                                <p>
                                    <strong>Last Updated By:</strong>{" "}
                                    {part.updatedByName || "Not recorded"}
                                </p>

                                <p className="mb-0">
                                    <strong>Last Updated At:</strong>{" "}
                                    {formatDate(part.updatedAt)}
                                </p>
                            </Card.Body>
                        </Card>

                        {/* Revision History */}
                        <Card>
                            <Card.Header className="fw-bold">
                                Revision History
                            </Card.Header>

                            <Card.Body>
                                {isHistoryLoading ? (
                                    <div className="text-center">
                                        <Spinner
                                            animation="border"
                                            size="sm"
                                        />
                                        <p className="mt-2">
                                            Loading revision history...
                                        </p>
                                    </div>
                                ) : historyError ? (
                                    <p className="text-danger mb-0">
                                        {historyError}
                                    </p>
                                ) : history.length === 0 ? (
                                    <p className="text-muted mb-0">
                                        No revision history available.
                                    </p>
                                ) : (
                                    <Accordion>
                                        {history.map((entry, index) => (
                                            <Accordion.Item
                                                eventKey={String(entry.id)}
                                                key={entry.id}
                                            >
                                                <Accordion.Header>
                                                    <div className="d-flex flex-column">
                                                        <strong>
                                                            Revision {entry.revision}
                                                            {" "}
                                                            <Badge
                                                                bg={
                                                                    entry.action === "CREATE"
                                                                        ? "success"
                                                                        : "primary"
                                                                }
                                                            >
                                                                {entry.action === "CREATE"
                                                                    ? "Created"
                                                                    : "Updated"}
                                                            </Badge>
                                                        </strong>

                                                        <small className="text-muted">
                                                            {formatDate(entry.changedAt)}
                                                            {" · "}
                                                            {entry.changedBy?.email || "Unknown user"}
                                                        </small>
                                                    </div>
                                                </Accordion.Header>

                                                <Accordion.Body>
                                                    <p>
                                                        <strong>Revision:</strong>{" "}
                                                        {entry.revision}
                                                    </p>

                                                    <p>
                                                        <strong>Lifecycle:</strong>{" "}
                                                        {entry.lifecycle}
                                                    </p>

                                                    <p>
                                                        <strong>Changed By:</strong>{" "}
                                                        {entry.changedBy?.email || "Unknown user"}
                                                    </p>

                                                    <p>
                                                        <strong>Changed At:</strong>{" "}
                                                        {formatDate(entry.changedAt)}
                                                    </p>

                                                    <hr />

                                                    <h6>Part Details at This Point</h6>

                                                    <Table
                                                        bordered
                                                        responsive
                                                        size="sm"
                                                        className="mb-0"
                                                    >
                                                        <tbody>
                                                            <tr>
                                                                <th>Part Number</th>
                                                                <td>{entry.details?.partNumber}</td>
                                                            </tr>

                                                            <tr>
                                                                <th>Name</th>
                                                                <td>{entry.details?.name}</td>
                                                            </tr>

                                                            <tr>
                                                                <th>Description</th>
                                                                <td>
                                                                    {entry.details?.description || "-"}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <th>Category</th>
                                                                <td>{entry.details?.category}</td>
                                                            </tr>

                                                            <tr>
                                                                <th>Revision</th>
                                                                <td>{entry.details?.revision}</td>
                                                            </tr>

                                                            <tr>
                                                                <th>Lifecycle</th>
                                                                <td>{entry.details?.lifecycle}</td>
                                                            </tr>

                                                            <tr>
                                                                <th>Unit Cost</th>
                                                                <td>
                                                                    {entry.details?.unitCost != null
                                                                        ? Number(entry.details.unitCost).toFixed(2)
                                                                        : "-"}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <th>Supplier</th>
                                                                <td>
                                                                    {entry.details?.supplier || "-"}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </Table>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        ))}
                                    </Accordion>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            ) : (
                <p className="text-center text-danger fw-bold">
                    Part cannot be found.
                </p>
            )}
        </Layout>
    );
};

export default RetrievePart;

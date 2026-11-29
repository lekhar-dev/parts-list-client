
import Layout from "../../components/layout/Layout";
import * as partService from "../../services/part.service";
import React, { useEffect, useState } from "react";
import { Card, Col, Row, Badge } from "react-bootstrap";
import { useParams } from "react-router-dom";

const RetrievePart = () => {
  const { partId } = useParams();
const [isLoading, setIsLoading] = useState(true);
  const [part, setPart] = useState({});

  const fetchPart = async () => {
    try {
        setIsLoading(true);
        const part = await partService.retrievePart(partId);
        setPart(part);
    } catch (err) {
        setPart(null);
    } finally {
        setIsLoading(false);
    }
};

  useEffect(() => {
    fetchPart();
  }, [partId]);

  return (
    <Layout>
      {isLoading ? (
            <p className="text-center">Loading part...</p>
        ) :part ? (
        <Row className="justify-content-center">
          <Col lg={5}>
            <h3 className="text-center mb-3">{part.name}</h3>

            <Card>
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
                  <strong>Part Number:</strong> {part.partNumber}
                </p>

                <p>
                  <strong>Name:</strong> {part.name}
                </p>

                <p>
                  <strong>Description:</strong>{" "}
                  {part.description || "No description available"}
                </p>

                <p>
                  <strong>Category:</strong> {part.category}
                </p>

                <p>
                  <strong>Revision:</strong> {part.revision}
                </p>

                <p>
                  <strong>Lifecycle:</strong> {part.lifecycle}
                </p>

                <p>
                  <strong>Unit Cost:</strong>{" "}
                  {part.unitCost != null
                    ? Number(part.unitCost).toFixed(2)
                    : "Not specified"}
                </p>

                <p className="mb-0">
                  <strong>Supplier:</strong>{" "}
                  {part.supplier || "Not specified"}
                </p>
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

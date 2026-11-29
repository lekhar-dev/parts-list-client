
import Layout from "../../components/layout/Layout";
import { firstUpperCase } from "../../helpers/string.helper";
import * as partService from "../../services/part.service";
import React, { useState } from "react";
import { Button, Col, Form, Row, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreatePart = () => {
    const navigate = useNavigate();

    const [partNumber, setPartNumber] = useState("");
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Electrical");
    const [revision, setRevision] = useState("A");
    const [lifecycle, setLifecycle] = useState("Prototype");
    const [unitCost, setUnitCost] = useState("");
    const [supplier, setSupplier] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submitForm = async (event) => {
        event.preventDefault();

        if (isSubmitting) return;

        const payload = {
            partNumber: partNumber.trim().toUpperCase(),
            name: name.trim(),
            description: description.trim(),
            category,
            revision: revision.trim().toUpperCase(),
            lifecycle,
            unitCost: Number(unitCost),
            supplier: supplier.trim(),
        };

        try {
            setIsSubmitting(true);

            const response = await partService.createPart(payload);

            if (response?.status) {
                toast.success(
                    `Part ${response?.part?.name} has been created!`
                );

                navigate("/parts");
            } else {
                toast.warn("Unable to create part.");
            }
        } catch (error) {
            const message =
                error?.response?.data?.errors?.body?.[0]?.message ||
                error?.response?.data?.message ||
                "An error has occurred.";

            toast.error(firstUpperCase(message));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <Row className="justify-content-center">
                <Col lg={7}>
                    <h3 className="text-center mb-4">
                        Create New Part
                    </h3>

                    <Form onSubmit={submitForm}>
                        <Form.Group className="mb-3">
                            <Form.Label>Part Number</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="PRT-0001"
                                value={partNumber}
                                onChange={(e) =>
                                    setPartNumber(e.target.value.toUpperCase())
                                }
                                required
                                pattern="PRT-[0-9]{4}"
                                title="Part number must follow format PRT-0001"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Part name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Part description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Category</Form.Label>
                            <Form.Select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            >
                                <option value="Electrical">Electrical</option>
                                <option value="Mechanical">Mechanical</option>
                                <option value="Fastener">Fastener</option>
                                <option value="Packaging">Packaging</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Revision</Form.Label>
                            <Form.Control
                                type="text"
                                value={revision}
                                onChange={(e) =>
                                    setRevision(e.target.value.toUpperCase())
                                }
                                pattern="[A-Z]+"
                                title="Revision must contain uppercase letters only"
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Lifecycle</Form.Label>
                            <Form.Select
                                value={lifecycle}
                                onChange={(e) => setLifecycle(e.target.value)}
                                required
                            >
                                <option value="Prototype">Prototype</option>
                                <option value="Production">Production</option>
                                <option value="Obsolete">Obsolete</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Unit Cost</Form.Label>
                            <Form.Control
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                value={unitCost}
                                onChange={(e) => setUnitCost(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Supplier</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Supplier name"
                                value={supplier}
                                onChange={(e) => setSupplier(e.target.value)}
                            />
                        </Form.Group>

                        <div className="d-flex gap-2">
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Spinner
                                            size="sm"
                                            className="me-2"
                                        />
                                        Creating...
                                    </>
                                ) : (
                                    "Add Part"
                                )}
                            </Button>

                            <Button
                                variant="secondary"
                                type="button"
                                onClick={() => navigate("/parts")}
                            >
                                Cancel
                            </Button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </Layout>
    );
};

export default CreatePart;

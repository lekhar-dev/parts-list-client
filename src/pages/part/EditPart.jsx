
import Layout from "../../components/layout/Layout";
import { firstUpperCase } from "../../helpers/string.helper";
import * as partService from "../../services/part.service";
import { useEffect, useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { NavLink, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditPart = () => {
  const { partId } = useParams();

  const [partNumber, setPartNumber] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Electrical");
  const [revision, setRevision] = useState("A");
  const [lifecycle, setLifecycle] = useState("Prototype");
  const [unitCost, setUnitCost] = useState("");
  const [supplier, setSupplier] = useState("");

  const populatePartFields = async () => {
    try {
      const part = await partService.retrievePart(partId);

      setPartNumber(part.partNumber || "");
      setName(part.name || "");
      setDescription(part.description || "");
      setCategory(part.category || "Electrical");
      setRevision(part.revision || "A");
      setLifecycle(part.lifecycle || "Prototype");
      setUnitCost(part.unitCost ?? "");
      setSupplier(part.supplier || "");
    } catch (err) {
      console.error(err.message);
      window.location.href = "/parts";
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();

    const payload = {
      partNumber,
      name,
      description,
      category,
      revision,
      lifecycle,
      unitCost: Number(unitCost),
      supplier,
    };

    try {
      const response = await partService.editPart(partId, payload);

      if (response?.status) {
        const partName = response.part.name;
        toast.success(`${partName} has been updated.`);
        window.location.href = "/parts";
      } else {
        toast.warn(`The part couldn't be updated.`);
      }
    } catch (error) {
      const retrieveErrorMessage = () => {
        const message =
          error?.response?.data?.errors?.body?.[0]?.message ||
          "Failed to updae part.\n Ensure the lifecycle updations only moves forward.";

        return firstUpperCase(message);
      };

      toast.error(retrieveErrorMessage());
    }
  };

  useEffect(() => {
    populatePartFields();
  }, [partId]);

  return (
    <Layout>
      <h3 className="text-center">Edit Part</h3>

      <Row className="justify-content-center">
        <Col lg={6}>
          <Form onSubmit={submitForm}>
            <Form.Group className="mb-3">
              <Form.Label>Part Number</Form.Label>
              <Form.Control
                type="text"
                value={partNumber}
                placeholder="PRT-0001"
                onChange={(e) => setPartNumber(e.target.value)}
                pattern="PRT-[0-9]{4}"
                title="Part number must follow format PRT-0001"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={name}
                placeholder="Part name"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                placeholder="Part description"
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
                placeholder="A"
                onChange={(e) => setRevision(e.target.value.toUpperCase())}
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
                value={unitCost}
                placeholder="0.00"
                onChange={(e) => setUnitCost(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Supplier</Form.Label>
              <Form.Control
                type="text"
                value={supplier}
                placeholder="Supplier name"
                onChange={(e) => setSupplier(e.target.value)}
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="m-1">
              Update
            </Button>

            {lifecycle !== "Production" && (
    <Button
        variant="danger"
        as={NavLink}
        to={`/remove-part/${partId}`}
        className="m-1"
    >
        Remove
    </Button>
)}
          </Form>
        </Col>
      </Row>
    </Layout>
  );
};

export default EditPart;

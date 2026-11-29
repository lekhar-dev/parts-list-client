
import { Button, Card, Badge } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const PartCard = ({ part }) => {
    return (
        <Card className="h-100 shadow-sm">
            <Card.Body>
                <h4>{part.name}</h4>

                <p>
                    <strong>Part Number:</strong> {part.partNumber}
                </p>

                <p>
                    <strong>Category:</strong> {part.category}
                </p>

                <p>
                    <strong>Revision:</strong> {part.revision}
                </p>

                <Badge
                    bg={
                        part.lifecycle === "Production"
                            ? "success"
                            : part.lifecycle === "Prototype"
                            ? "primary"
                            : "secondary"
                    }
                    className="mb-3"
                >
                    {part.lifecycle}
                </Badge>

                <p>
                    <strong>Unit Cost:</strong>{" "}
                    {part.unitCost != null
                        ? Number(part.unitCost).toFixed(2)
                        : "Not specified"}
                </p>

                {part.supplier && (
                    <p>
                        <strong>Supplier:</strong> {part.supplier}
                    </p>
                )}

                <div className="d-flex gap-2">
                    <Button
                        variant="outline-primary"
                        as={NavLink}
                        to={`/parts/${part.id}`}
                    >
                        View
                    </Button>

                    <Button
                        variant="secondary"
                        as={NavLink}
                        to={`/edit-part/${part.id}`}
                    >
                        Edit
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default PartCard;

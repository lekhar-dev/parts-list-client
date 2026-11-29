
import Layout from "../../components/layout/Layout";
import * as partService from "../../services/part.service";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const RemovePart = () => {
  const DELAY_BEFORE_REDIRECTION_MS = 1000; // 1 second

  const { partId } = useParams();

  const submitAction = async () => {
    try {
      const response = await partService.removePart(partId);

      if (response?.status) {
        toast.success("Part has been removed.");
      } else {
        toast.warn("Part couldn't be removed.");
      }

      setTimeout(() => {
        window.location.href = "/parts";
      }, DELAY_BEFORE_REDIRECTION_MS);
    } catch (error) {
      toast.error("Part cannot be removed.");
      console.error(error.message);
    }
  };

  const cancelAction = () => {
    window.location.href = "/parts";
  };

  return (
    <Layout>
      <h4 className="text-center">
        Are you sure you want to remove part #{partId}?
      </h4>

      <Row className="justify-content-center">
        <Col md={4}>
          <Form className="mt-4">
            <Button
              variant="danger"
              onClick={submitAction}
              className="m-1"
            >
              Yes, remove this part
            </Button>

            <Button
              variant="secondary"
              onClick={cancelAction}
              className="m-1"
            >
              No, revert my action
            </Button>
          </Form>
        </Col>
      </Row>
    </Layout>
  );
};

export default RemovePart;

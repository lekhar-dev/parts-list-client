
import Layout from "../../components/layout/Layout";
import * as userService from "../../services/user.service";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const RemoveUser = () => {
  const DELAY_BEFORE_REDIRECTION_MS = 1000;

  const { userId } = useParams();

  const submitAction = async () => {
    try {
      const response = await userService.removeUser(userId);

      if (response?.status) {
        toast.success(
          response?.message || "User has been removed."
        );

        setTimeout(() => {
          window.location.href = "/users";
        }, DELAY_BEFORE_REDIRECTION_MS);
      } else {
        toast.warn(
          response?.message || "User couldn't be removed."
        );
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.errors?.body?.[0]?.message ||
        "User cannot be removed.";

      toast.error(message);
      console.error(error);
    }
  };

  const cancelAction = () => {
    window.location.href = "/users";
  };

  return (
    <Layout>
      <h4 className="text-center">
        Are you sure to remove #{userId} user?
      </h4>

      <Row className="justify-content-center">
        <Col md={4}>
          <Form className="mt-4">
            <Button
              variant="danger"
              onClick={submitAction}
              className="m-1"
            >
              Yes, remove this user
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

export default RemoveUser;

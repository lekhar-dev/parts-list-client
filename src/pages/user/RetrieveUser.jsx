
import Layout from "../../components/layout/Layout";
import * as userService from "../../services/user.service";
import { useEffect, useState } from "react";
import { Card, Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";

const RetrieveUser = () => {
  const { userId } = useParams();

  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await userService.retrieveUser(userId);
      setUser(response?.user || response);
    } catch (error) {
      console.error(error);
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [userId]);

  return (
    <Layout>
      {user ? (
        <Row className="justify-content-center">
          <Col lg={5}>
            <h3 className="text-center mb-3">{user.name}</h3>

            <Card>
              <Card.Body className="text-center">
                <p>{user.email}</p>
                <p>
                  <strong>Account ID:</strong> {user.id}
                </p>
                <p>
                  <strong>Created At:</strong>{" "}
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "Not available"}
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      ) : (
        <p className="text-center text-danger fw-bold">
          User cannot be found.
        </p>
      )}
    </Layout>
  );
};

export default RetrieveUser;


import Layout from "../../components/layout/Layout";
// import UserCard from "../../components/user/UserCard";
import * as userService from "../../services/user.service";
import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { List } from "react-content-loader";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);

      const response = await userService.retrieveAllUsers();

      // Backend returns { status: true, users: [...] }
      setUsers(response?.users || []);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Error while connecting to the server.";

      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Layout>
      {isLoading ? (
        <div className="text-center">
          <List />
        </div>
      ) : errorMessage ? (
        <h3 className="text-center text-danger fw-bold">
          {errorMessage}
        </h3>
      ) : (
        <>
          <h4 className="text-center mb-3">Users</h4>

          {users.length === 0 ? (
            <p className="text-center">
              No users found.
            </p>
          ) : (
            <Row className="justify-content-center">
              {users.map((user) => (
                <Col key={user.id} lg={4} className="p-1">
                  <UserCard user={user} />
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Layout>
  );
};

export default UsersList;

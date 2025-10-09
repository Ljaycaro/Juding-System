import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JPGLogo from "../../../assets/logoJPG.svg";
import styles from "./TabulatorLogin.module.css";
import axios from "axios";
import { Form, Container, Row, Col, Alert, Spinner, Card } from "react-bootstrap";
import { TabulatorLogin } from "./TabulatorLogin";
import "bootstrap/dist/css/bootstrap.min.css";

type LoginScreenProps = {
  logo?: string;
  title?: string;
};

export const TabulatorLoginScreen = ({
  logo = JPGLogo,
  title = "Digital Judging System",
}: LoginScreenProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post("http://localhost:8000/api/tabulator/login", {
        username: username.trim(),
        password: password.trim(),
      });

      if (response.data.success) {
        localStorage.setItem("tabulator", JSON.stringify(response.data.user));
        navigate("/tabulator/dashboard");
      }
    } catch (err: any) {
      console.error(err.response);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={6} lg={4} className="d-flex justify-content-center flex-column">
          <Card
            className="p-4 border-0 align-items-center"
            style={{
              maxWidth: "360px",
              height: "auto",
              padding: "24px",
              boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.1)",
              borderRadius: "8px",
            }}
          >
            <Card.Body>
              <div className="text-center mb-4">
                <div className={styles.title}>
                  <img src={logo} alt="Logo" className={styles["JPG-LOGO"]} />
                  <div className={styles["text-wrapper"]}>{title}</div>
                </div>
              </div>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleLogin();
                }}
              >
                <Form.Group className="mb-3" controlId="formUsername">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    className="rounded-3"
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="rounded-3"
                  />
                </Form.Group>
                <div className="d-grid gap-2">
                  <button
                    type="button"
                    className={styles["btn-login"]}
                    onClick={loading ? undefined : handleLogin}
                    disabled={loading}
                  >
                    {loading ? <Spinner animation="border" size="sm" /> : "Login"}
                  </button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          {error && (
            <Alert variant="danger" style={{ maxWidth: "360px" }} className="mt-3 text-center">
              {error}
            </Alert>
          )}
        </Col>
      </Row>
    </Container>
  );
};

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JPGLogo from "../../../assets/logoJPG.svg";
import styles from "./JudgeLogin.module.css";
import { Form, Container, Row, Col, Alert, Spinner, Card } from "react-bootstrap";
import { Login } from "./JudgeLogin";
import "bootstrap/dist/css/bootstrap.min.css";

type JudgeLoginScreenProps = {
  logo?: string;
  title?: string;
};

export const JudgeLoginScreen = ({
  logo = JPGLogo,
  title = "Digital Judging System",
} : JudgeLoginScreenProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    const cleanUsername = username.trim();
    // ===========================
    // Temporary login bypass
    // ===========================
    setTimeout(() => {
      if (cleanUsername === "judge" && password === "judge") {
        setSuccess(true);
        navigate("/judge");
      } else {
        setError("Invalid credentials. Try judge/judge.");
      }
      setLoading(false);
    }, 1000);


  };

  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={6} lg={4} className="d-flex justify-content-center">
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
              <Form>
                <Form.Group className="mb-3 d-flex justify-content-center flex-column" controlId="formUsername">
                  <Form.Label className="text-center">Judge Access Code</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your access code"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    className="rounded-3"
                  />
                </Form.Group>
                
    
                <div className="d-grid gap-2">
                  <div onClick={loading ? undefined : handleLogin}>
                    <Login className="btnlogin" />
                  </div>
                  {loading && (
                    <div className="text-center mt-2">
                      <Spinner animation="border" size="sm" />
                    </div>
                  )}
                </div>
              </Form>
              
            </Card.Body>
          </Card>
          {error && (
              <Alert variant="danger" className="mt-3 text-center">
                {error}
              </Alert>
            )}
            {success && (
              <Alert variant="success" className="mt-3 text-center">
                Login successful!
              </Alert>
            )}
        </Col>
      </Row>
    </Container>
  );
};

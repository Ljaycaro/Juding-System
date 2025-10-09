import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JPGLogo from "../../../assets/logoJPG.svg";
import styles from "./JudgeLogin.module.css";
import axios from "axios";
import {
  Form,
  Container,
  Row,
  Col,
  Alert,
  Spinner,
  Card,
} from "react-bootstrap";
import { Login } from "./JudgeLogin";
import "bootstrap/dist/css/bootstrap.min.css";

type JudgeLoginScreenProps = {
  logo?: string;
  title?: string;
};

export const JudgeLoginScreen = ({
  logo = JPGLogo,
  title = "Digital Judging System",
}: JudgeLoginScreenProps) => {
  const [judgeCode, setJudgeCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleJudgeCodeInput = async () => {
    if (!judgeCode.trim()) {
      setError("Please enter a judge code.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    const cleanJudgeCode = judgeCode.trim();

    try {
      const response = await axios.post("http://localhost:8000/api/judge/login", {
        judge_code: cleanJudgeCode,
      });

      if (response.data.success) {
        setSuccess(true);
        localStorage.setItem("judge", JSON.stringify(response.data.judge));
        navigate("/judge/dashboard");
      }
    } catch (err: any) {
      console.error(err.response);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      fluid
      className="min-vh-100 d-flex align-items-center justify-content-center"
    >
      <Row className="w-100 justify-content-center">
        <Col
          xs={12}
          sm={8}
          md={6}
          lg={4}
          className="d-flex flex-column align-items-center"
        >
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
              <div className="text-center mb-4 d-flex flex-column">
                <div className={styles.title}>
                  <img src={logo} alt="Logo" className={styles["JPG-LOGO"]} />
                  <div className={styles["text-wrapper"]}>{title}</div>
                </div>
              </div>

              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleJudgeCodeInput();
                }}
              >
                <Form.Group
                  className="mb-3 d-flex justify-content-center flex-column"
                  controlId="formJudgeCode"
                >
                  <Form.Label className="text-center">
                    Judge Access Code
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your access code"
                    value={judgeCode}
                    onChange={(e) => setJudgeCode(e.target.value)}
                    disabled={loading}
                    className="rounded-3"
                    onKeyDown={(event: React.KeyboardEvent) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleJudgeCodeInput();
                      }
                    }}
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <button
                    type="button"
                    className={styles["btn-login"]}
                    onClick={loading ? undefined : handleJudgeCodeInput}
                    disabled={loading}
                  >
                    {loading ? (
                      <Spinner animation="border" size="sm" />
                    ) : (
                      "Login"
                    )}
                  </button>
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

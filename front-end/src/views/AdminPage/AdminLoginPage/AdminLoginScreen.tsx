import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JPGLogo from "../../../assets/logoJPG.svg";
import styles from "./Login.module.css";
import {
 Form,
 Container,
 Row,
 Col,
 Alert,
 Spinner,
 Card,
} from "react-bootstrap";
import { AdminLogin } from "./Login";
import "bootstrap/dist/css/bootstrap.min.css";
import { AdminServiceProvider } from "../../../api/AdminServiceProvider";
import { UserServiceProvider } from "../../../api/UserServiceProvider";
import { Login } from "../../JudgeInterface/JudgeLoginPage/JudgeLogin";

type AdminLoginScreenProps = {
 logo?: string;
 title?: string;
};

export const AdminLoginScreen = ({
 logo = JPGLogo,
 title = "Digital Judging System",
}: AdminLoginScreenProps) => {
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

  try{
    const success = await UserServiceProvider.loginUser(username, password);
    if(success) setSuccess(true);
    

    //redirect to admin page
    setTimeout( ()=>{
      navigate('/admin/dashboard');
    }, 2000);
  }catch(e : any){
    if(e.code == 'ERR_NETWORK') setError('Cannot connect to the server!');
    if(e.code == 'ERR_BAD_REQUEST') setError('Invalid Credentials!');
    setLoading(false)
  }
 }

   return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={6} lg={4} className="d-flex align-items-center flex-column">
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
              <Alert variant="danger" style={{maxWidth: "360px"}} className="mt-3 text-center w-100">
                {error}
              </Alert>
            )}
            {success && (
              <Alert variant="success" style={{maxWidth: "360px"}} className="mt-3 text-center w-100">
                Login successful!
              </Alert>
            )}
        </Col>
      </Row>
    </Container>
  );
};

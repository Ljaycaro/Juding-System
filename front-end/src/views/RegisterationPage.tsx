import { RedButton } from "../components/RedButton"

import style from './RegistrationPage.module.css';
import logo from '../assets/logoJPG.svg'
import { Login } from "iconsax-reactjs";
import { Spinner, Form } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export const RegistrationPage = () => {

     const [firstName, setFirstName] = useState("");
     const [lastName, setLastName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [confirmPassword, setConfirmPassword] = useState("");
     const [userType, setUserType] = useState("");
     const [error, setError] = useState<string | null>(null);
     const [loading, setLoading] = useState(false);
     const [success, setSuccess] = useState(false);

     const navigator = useNavigate();

     const _handleCreateAccount = () => {
        setLoading(true);
    
        setTimeout(()=>{
            console.log(firstName, lastName, email, password, confirmPassword);
            setLoading(false);


            //if success
            //login user
        }, 200);
     }

    return (
        <>
            <div className="container d-flex justify-content-center" style={{height : '100vh'}}>
                <div className="d-flex flex-column align-items-center justify-content-center" style={{width : '600px', maxWidth : '600px'}}>
                    <div className={`${style.header} d-flex flex-column align-items-center`}>
                        <img src={logo} width={'120px'}/>
                        <h3 className="m-0 fw-bold">Create Account</h3>
                    </div>
                    <div className={`${style.forms}`}>

                        <Form className="mt-2">
                            <Form.Group className="mb-3 d-flex flex-row" controlId="accountRegistration">

                                {/** First Name**/}
                                <div className="me-2">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Dela Cruz"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        disabled={loading}
                                        className="rounded-3"
                                    />
                                </div>

                                {/** First Name**/}
                                <div className="ms-2">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Juan"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        disabled={loading}
                                        className="rounded-3"
                                    />
                                </div>

                                
                            </Form.Group>


                            <Form.Group className="mb-3" controlId="formPassword">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="delacruzjuan@nddu.edu.ph"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                    className="rounded-3 mb-3"
                                />
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="*****"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                    className="rounded-3  mb-3"
                                />
                                <Form.Label>Confirm Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="*****"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    disabled={loading}
                                    className="rounded-3 mb-3"
                                />
                                <Form.Label>User Type</Form.Label>
                                <Form.Select
                                    value={userType}
                                    onChange={(e) => setUserType(e.target.value)}
                                    disabled={loading}
                                    className="rounded-3"
                                >
                                    <option value={'admin'}>Admin</option>
                                    <option value={'tabulator'}>Tabulator</option>
                                </Form.Select>
                            </Form.Group>
                            <div className="d-grid gap-2">
                            <div>
                                
                                {loading ? (
                                    <div className="text-center mt-2">
                                    <Spinner animation="border" size="sm" />
                                    </div>
                                ) : 
                                
                                <RedButton style={{minHeight : '36px'}} onClick={()=>_handleCreateAccount()}>Create Account</RedButton>
                                
                                }

                                <p className={`text-center m-1 ${style.hasAccount}`} onClick={()=>{navigator('/')}}  >Already have an account? <b>Sign In</b></p>
                            </div>
                            
                            </div>
                        </Form>
                

                    </div>

                </div>
            </div>
        </>
    )
}
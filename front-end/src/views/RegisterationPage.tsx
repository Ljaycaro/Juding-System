import { RedButton } from "../components/RedButton"

import style from './RegistrationPage.module.css';
import logo from '../assets/logoJPG.svg'
import { Login } from "iconsax-reactjs";
import { Spinner, Form, Alert } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserServiceProvider } from "../api/UserServiceProvider";


export const RegistrationPage = () => {

     const [firstName, setFirstName] = useState("");
     const [lastName, setLastName] = useState("");
     const [username, setUsername] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [confirmPassword, setConfirmPassword] = useState("");
     const [userType, setUserType] = useState("admin");
     const [error, setError] = useState<string | null>(null);
     const [loading, setLoading] = useState(false);
     const [success, setSuccess] = useState(false);

     const navigator = useNavigate();

     const _handleCreateAccount = async () => {

        

        setLoading(true);
        try{

            if(confirmPassword.trim() != password.trim()) throw new Error('Passwords do not match!');

            const response = await UserServiceProvider.createUserAccount(userType, firstName, lastName, username, email, password);
            console.log(response);
            setSuccess(true);

            setTimeout(()=>{
                if(userType == 'admin') navigator('/admin/dashboard');
                else navigator('/tabulator/dashboard');
            }, 1500);
        }
        
        catch(e : any){
            console.error(e);
            setSuccess(false);

            if(e.status == 422) setError("Invalid Input!");
            else setError(e.message);
        }
        
        finally{
            setLoading(false);
        }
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
                            <div className="mb-3 d-flex flex-row" >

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

                                
                            </div>


                            <div className="mb-3" >
                                <Form.Label>Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="iamjuan"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={loading}
                                    className="rounded-3 mb-3"
                                />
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
                            </div>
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
                        {error && (
                            <Alert variant="danger" style={{maxWidth: "360px"}} className="mt-3 text-center w-100">
                                {error}
                            </Alert>
                            )}
                            {success && (
                            <Alert variant="success" style={{maxWidth: "360px"}} className="mt-3 text-center w-100">
                                Created Account successfuly, logging in now!
                            </Alert>
                        )}
                </div>
            </div>
        </>
    )
}
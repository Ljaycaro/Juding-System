import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { AdminServiceProvider } from "../api/AdminServiceProvider";
import { Api } from "../api/api";
import { UserServiceProvider } from "../api/UserServiceProvider";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role : string
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role}) => {
  const [loading, setLoading] = useState(true);

  useEffect( () => {
    if( Api.hasToken() ){
      UserServiceProvider.verifyRole(role);
    }else{
      UserServiceProvider.redirectToLogin();
    }

  }, []);

  return <>{children}</>;
};

export default ProtectedRoute;

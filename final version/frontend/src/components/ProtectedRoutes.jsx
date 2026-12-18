import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser, getToken } from "../api";

function ProtectedRoutes() {
  const user = getStoredUser();
  const token = getToken();

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoutes;

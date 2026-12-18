import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser, getToken } from "../api";

function RoleBasedRoutes({ allowedRoles }) {
  const user = getStoredUser();
  const token = getToken();

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorised" replace />;
  }

  return <Outlet />;
}

export default RoleBasedRoutes;

import React from 'react'
import { Navigate,Outlet } from 'react-router-dom';

function RoleBasedRoutes({allowedRoles}) {

    const storedUser = localStorage.getItem('user');

    const user = storedUser ? JSON.parse(storedUser):null;

    if(!user){
        return <Navigate to="/login" replace />;
    }

    if(!allowedRoles.includes(user.role)){
        return <Navigate to="/unauthorised" replace />
    }
  return (
   <Outlet/>
  )
}


const storedUser = localStorage.getItem('user');

const user = storedUser ? JSON.parse(storedUser):null ;

if(!user){
    return <Navigate to="/login" replace />;
}

if(!allowedRoles.includes(user.role)){
    return <Navigate to="/unauthorised" replace />
}
export default RoleBasedRoutes
{allowedRoles}
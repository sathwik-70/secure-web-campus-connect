import React from 'react'
import { Navigate,Outlet } from 'react-router-dom'
function ProtectedRoutes() {

    const user = localStorage.getItem('user')

    if(!user){
        return <Navigate to="/login"/>
    }

  return (
      <Outlet/>
  )
}
export default ProtectedRoutes

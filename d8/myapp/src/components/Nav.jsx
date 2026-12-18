import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Nav() {

  const user = JSON.parse(localStorage.getItem('user'));
  const isAuthenticated = !!user;
  const logout = ()=>{
    localStorage.removeItem('user');
    navigate('/login')

  }
  const navigate = useNavigate();

  const navItems = {
    ADMIN: [
      {
        label: "Dashboard",
        path:"/dashboard"
      },
      {
        label: "user management",
        path: "/admin/users"
      }
    ],
    USER:[
      {
        label: "posts",
        path: "/dashboard"
      },{

      }
    ]
  };
  return (
    <header>
      <h2>Campusconnect</h2>
      <nav >

      {!isAuthenticated ?(
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>):(
          <>
          {navItems[user.role]?.map((item) =>(
            <NavLink key={item.path} to={item.path}>{item.label}</NavLink>
          ))}
          <span> welcome {user.name}</span>

        </>
      )}

        {/* <NavLink to="/">Login</NavLink>
        <NavLink to="/register">Register</NavLink> */}
        {/* <NavLink to="/dashboard">Dashboard</NavLink> */}
        {/* <p>Login</p>
        <p>Register</p>
        <p>Dashboard</p> */}
      </nav>
    </header>


  );
}

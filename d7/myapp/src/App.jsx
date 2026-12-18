import { useState } from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import './App.css';
import Nav from './components/Nav';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import ProtectedRoutes from './components/ProtectedRoutes';

// function App() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLogin, setIsLogin] = useState(false);
//   const [isRegister, setIsRegister] = useState(false);

//   const handleLogin = (userEmail, userPassword) => {
//     setEmail(userEmail);
//     setPassword(userPassword);
//     setIsLogin(true);
//   };

//   return (
//     <>
//       <Nav />
//       {isLogin ? (
//         <Dashboard email={email} password={password} />
//       ) : isRegister ? (
//         <Register
//           onLogin={handleLogin}
//           switchToLogin={() => setIsRegister(false)}
//         />
//       ) : (
//         <Login
//           onLogin={handleLogin}
//           registerPage={() => setIsRegister(true)}
//         />
//       )}
//       <Footer />
//     </>
//   );
// }



function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleLogin = (userEmail, userPassword) => {
    setEmail(userEmail);
    setPassword(userPassword);
    setIsLogin(true);
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
  };

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<ProtectedRoutes/>} >
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;

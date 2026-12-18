import { useState } from 'react';
import './App.css';
import Nav from './components/Nav';
import Form from './components/Form';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Card from './components/Card'

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const handleLogin = (userEmail, userPassword) => {
    setEmail(userEmail);
    setPassword(userPassword);
    setIsLogin(true);
  };

  return (
    <>
      <Nav />
      {isLogin ? (
        <Dashboard email={email} password={password} />
      ) : (
        <Form onLogin={handleLogin} />
      )}
      <Footer />
    </>
  );
}

export default App;

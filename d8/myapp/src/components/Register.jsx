import React, { useState } from "react";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Register({ onLogin, switchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName]= useState("");
  const [dob, setDob] = useState("");
  const [gender,setGender] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <main>
        
      <form className="box" onSubmit={handleSubmit}>
        <h2>Student Registration form</h2>

        <label htmlFor="name">Name :</label>
        <input type="text" id="name" name="name" placeholder="Enter your name" required 
        value={name}
          onChange={(e) => setName(e.target.value)}/>

        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password :</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="dob">Date of Birth :</label>
        <input type="date" id="dob" name="dob" required 
        value={dob}
          onChange={(e) => setDob(e.target.value)}/>

        <div className="row">
          <label>Gender :</label>
          <input type="radio" id="male" name="gender" required 
          value={gender}
          onChange={(e) => setGender(e.target.value)}/>
          <label htmlFor="male">Male</label>
          <input type="radio" id="female" name="gender" 
          value={gender}
          onChange={(e) => setGender(e.target.value)}/>
          <label htmlFor="female">Female</label>
        </div>

        <div className="row">
          <input type="checkbox" id="terms" name="terms" required />
          <label htmlFor="terms">I accept the terms</label>
        </div>

        <button type="submit">Register</button>
        <button type="button" onClick={switchToLogin}>
          Already have an account? Login
        </button>
      </form>
      
    </main>
    
  );
}

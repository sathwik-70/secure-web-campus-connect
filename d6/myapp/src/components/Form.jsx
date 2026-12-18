import React, { useState } from "react"
import Dashboard from "./Dashboard";
export default function Form({onLogin}){

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);

    console.log("Email: ", email);
    console.log("password", password);
  };

    return(
        <main>
        <form className="box"  onSubmit={handleSubmit}>

      <h2>Student Registration form</h2>

      {/* <label htmlFor="name">Name :</label>
      <input type="text" id="name" name="name" placeholder="Enter your name" required  /> */}

      <label htmlFor="email">Email :</label>
      <input type="email" id="email" name="email" placeholder="Enter your email" requiredvalue={email} onChange={(e) => setEmail(e.target.value)} />

      <label htmlFor="password">Password :</label>
      <input type="password" id="password" name="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)}></input>

      {/* <label for="dob">Date of Birth :</label>
      <input type="date" id="dob" name="dob" required></input>

      <div class="row">
        <label for="gender">Gender :</label>
        <input type="radio" id="male" name="gender" value="male" required></input>
        <label for="male">Male</label>
        <input type="radio" id="female" name="gender" value="female"></input>
        <label for="female">Female</label>
      </div>

      <div class="row">
        <input type="checkbox" id="terms" name="terms" required></input>
        <label for="terms">I accept the terms</label>
      </div> */}

      <button type="submit">Register</button>
    </form>
    </main>
    )
}
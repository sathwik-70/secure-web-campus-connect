import React, { useState } from "react"
import Dashboard from "./Dashboard";
import { useNavigate } from 'react-router-dom';
import Footer from "./Footer";
import Nav from './Nav'
// export default function Login({onLogin, registerPage}){

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onLogin(email, password);

//     console.log("Email: ", email);
//     console.log("password", password);
//   };

//     return(
//         <main>
//         <form className="box"  onSubmit={handleSubmit}>

//       <h2>Student Login form</h2>

//       {/* <label htmlFor="name">Name :</label>
//       <input type="text" id="name" name="name" placeholder="Enter your name" required  /> */}

//       <label htmlFor="email">Email :</label>
//       <input type="email" id="email" name="email" placeholder="Enter your email" required value={email} onChange={(e) => setEmail(e.target.value)} />

//       <label htmlFor="password">Password :</label>
//       <input type="password" id="password" name="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)}></input>

//       {/* <label for="dob">Date of Birth :</label>
//       <input type="date" id="dob" name="dob" required></input>

//       <div class="row">
//         <label for="gender">Gender :</label>
//         <input type="radio" id="male" name="gender" value="male" required></input>
//         <label for="male">Male</label>
//         <input type="radio" id="female" name="gender" value="female"></input>
//         <label for="female">Female</label>
//       </div>

//       <div class="row">
//         <input type="checkbox" id="terms" name="terms" required></input>
//         <label for="terms">I accept the terms</label>
//       </div> */}

//       <button type="submit">Login</button>
//       <button type="button" onClick={registerPage}>Register</button>
//     </form>
//     </main>
//     )
// }



  const sampleusers = {
  "arjun.sharma@example.com": {
    id: 1,
    name: "Arjun Sharma",
    role: "admin"
  },
  "priya.nair@example.com": {
    id: 2,
    name: "Priya Nair",
    role: "faculty"
  },
  "rohan.verma@example.com": {
    id: 3,
    name: "Rohan Verma",
    role: "student"
  },
  "ananya.reddy@example.com": {
    id: 4,
    name: "Ananya Reddy",
    role: "stident"
  },
  "vikram.patel@example.com": {
    id: 5,
    name: "Vikram Patel",
    role: "student"
  }
};

export default function Login({onLogin}){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const navigate = useNavigate();
  // Temporary data for users mock.


  

  const handleSubmit = async(e) => {

  //   // connect basic 
  // const response = await fetch(
  //   "http://localhost:5000/api/login",{
  //     method:"POST",

  //     headers:{
  //       "Content-Type" : "application/json"
  //     }

  //   }
  // )
    e.preventDefault();

    const user= sampleusers[email.trim().toLowerCase()];

    if(!user || !password.trim()){
      alert("invalid email or password")
      return;
    }
    localStorage.setItem("user", JSON.stringify(user));

    

    navigate("/dashboard");

    console.log("Email: ", email);
    console.log("password", password);


  };
  return(
   // <form className="box"  onSubmit={handleSubmit}>
   <>
    {/* <Nav/> */}

   <form className="box" onSubmit={handleSubmit}>
      <h2>Student Login form</h2>

      <label htmlFor="email">Email :</label>
      <input type="email" id="email" 
      name="email" 
      placeholder="Enter your email" 
      required value={email} 
      onChange={(e) => setEmail(e.target.value)} />

      <label htmlFor="password">Password :</label>
      <input type="password" id="password" name="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)}></input>

      <button type="submit" id="submit">Login</button>
    </form>
    
    {/* <Footer/> */}
    </>
  );
}
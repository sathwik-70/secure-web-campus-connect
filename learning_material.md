# Full-Stack Secure Web Development — Beginner's Step-by-Step 10-Day Guide

This guide is written so **a beginner can build the entire Campus Connect full-stack project from scratch**, day by day (`d1`–`d10`), without getting stuck on common setup mistakes, and then install and run **`final version/`**.

---

## 0. Mental Model & Workspace Map (Before You Start)

Every full-stack web app has **3 parts** running on your computer:
1. **Frontend (Browser — HTML/CSS/React, port `5173`):** What the user sees and clicks.
2. **Backend (Node.js + Express, port `5007`):** Receives requests, checks passwords/JWTs, and enforces rules.
3. **Database (MongoDB, port `27017`):** Saves users, posts, events, and comments permanently.

```text
Secure web/
├── package.json        # Root manifest ("name": "d2", dotenv ^18.0.10, mongoose ^9.13.4, nodemon ^3.1.14, react ^19.3.1, vite ^8.0.16)
├── .env                # Root environment file
├── tasks               # 7 JS practice prompts
├── Assignment/         # Standalone Campusconnect registration page (index.html, style.css)
├── d1/                 # Day 1:  DOM toggling, loops, arrow functions, array & string methods
├── d2/                 # Day 2:  Async JS, Node.js, package.json, CJS vs ESM, raw http server (:5000)
├── d3/                 # Day 3:  Web/HTTP notes, HTML5 forms, Flexbox navbar CSS
├── d5/                 # Day 5:  MongoDB + Mongoose CRUD script (mongodb://localhost:27017/ASSD)
├── d6/                 # Day 6:  Responsive @media CSS + React/Vite SPA (`useState` login)
├── d7/                 # Day 7:  React Router v7, localStorage auth, Protected & Role-Based Routes
├── d8/                 # Day 8:  React snapshot (d8/myapp) + Express 5 MVC Backend (d8/backend :5001)
├── d9/                 # Day 9:  `bcrypt` password hashing, Login API, CRUD routes (:5007)
├── d10/                # Day 10: `cors`, `jsonwebtoken` (JWT), RBAC, `multer` (2 MB Buffer upload)
└── final version/      # Fixed & connected full-stack app (`backend/` :5007 + `frontend/` :5173)
```

> **Windows PowerShell Note:** In older Windows PowerShell (5.1), run commands one line at a time (or separate them with `;` instead of `&&`).

---

## 1. Day-by-Day Build Guide (`d1/` to `d10/`)

```mermaid
flowchart LR
    D1["Day 1\nHTML + JS"] --> D2["Day 2\nAsync + Node :5000"]
    D2 --> D3["Day 3 + Assignment\nHTTP + Forms + CSS"]
    D3 --> D5["Day 5\nMongoose CRUD"]
    D5 --> D6["Day 6\nVite + React State"]
    D6 --> D7["Day 7\nRouter + Guards"]
    D7 --> D8["Day 8\nExpress MVC :5001"]
    D8 --> D9["Day 9\nBcrypt + CRUD :5007"]
    D9 --> D10["Day 10\nJWT + RBAC + Multer"]
    D10 --> FINAL["final version/\nInstall & Run"]
```

---

### Day 1 — HTML, DOM Manipulation & JavaScript Core (`d1/`)

#### How to Build It
1. Create a folder `d1/` with `index.html` and `main.js`.
2. Open `index.html` in a browser and press **`F12` -> Console** to see `console.log()` outputs.

```text
d1/
├── index.html    # Webpage with inline <style>, buttons, and inline <script>
└── main.js       # Dark mode toggle, loops, arrow function, array & string methods
```

#### Defaults & Common Beginner Confusions
- **Browser Default:** `<body>` starts with a white background and black text. `<script>` tags run top-to-bottom as HTML loads.
- **`id` vs `class`:** `document.getElementById("demo")` searches for `id="demo"`. In `d1/index.html`, `<h1 id="abc" class="demo">` has `id="abc"`, so `getElementById("demo")` returns `null` (you would use `getElementById("abc")` or `querySelector(".demo")`).
- **Inline CSS attribute typo:** Write `style="background-color:white; color:black;"`, not bare CSS attributes on `<button>`.
- **`for...in` vs `for...of`:** `for...in` loops over **string indices** (`"0"`, `"1"`, ...); `for...of` loops over **actual values** (`0`, `1`, ...).
- **Array `pop()` & String `slice()`:** `arr.pop()` ignores arguments (`aa.pop(222)` still removes the last item). `str.slice(start, end)` ignores any 3rd argument (`demo1.slice(0, 4, 1)` is identical to `demo1.slice(0, 4)`), and negative indices count from the end (`demo1.slice(-2)`).

#### Complete Day 1 Snippets
```html
<!-- d1/index.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Basic Document</title>
  <script src="main.js"></script>
  <style>
    body { background-color: white; color: black; }
    .dark { background-color: black; color: white; }
  </style>
</head>
<body>
  <h1 id="abc" class="demo">Hello Students</h1>
  <button onclick="alert('hello students')">click me</button>
  <button onclick="darkmode()">dark mode</button>
  <script>
    console.log("Helo there");
    let x = document.getElementById("abc");
    multiplication(2, 3);
  </script>
</body>
</html>
```

```js
// d1/main.js
function darkmode() {
  document.body.classList.toggle("dark");
}

// 1. Loops (0..100)
let x = [], forin = [], forof = [];
for (let a = 0; a <= 100; a++) { x.push(a); }
for (let num in x) { if (num % 2 == 0) forin.push(num); } // even indices ("0", "2", ...)
for (let odd of x) { if (odd % 2 != 0) forof.push(odd); } // odd values (1, 3, ...)

// 2. Arrow function & Array Higher-Order Methods
let multiplication = (a, b) => {
  console.log("Multiplication of", a, "and ", b, "is : ", a * b);
};

let arr = [1, 2, 3, 4, 5];
arr.forEach((val) => console.log(val));
let squares = arr.map((s) => s * s);                 // [1, 4, 9, 16, 25]
let even = arr.filter((x) => x % 2 == 0);            // [2, 4]
const sum = arr.reduce((acc, res) => acc + res, 0);  // 15

// 3. Template literals & String slice
const obj = [{ item: "book", price: 500 }];
let output = `the cost of ${obj[0].item} is ${obj[0].price} rupees`;
let demo1 = "hello123123";
console.log(demo1.slice(0, 4), demo1.slice(4), demo1.slice(-2)); // "hell", "o123123", "23"

// 4. Array mutators: push, pop, shift, splice(startIndex, deleteCount, ...newItems)
const fruits = ["Apple", "Banana", "Mango", "Orange"];
const removed = fruits.splice(1, 2); // fruits = ["Apple", "Orange"], removed = ["Banana", "Mango"]

let comp = ["Bloom", "apple", "uber", "google", "ibm", "jio"];
comp.shift();              // removes "Bloom" (start)
comp.splice(1, 1, "ola");  // replaces index 1 ("uber") with "ola"
comp.push("amazon");       // adds "amazon" (end)
```

---

### Day 2 — Asynchronous JS, Module Systems & Node.js Server (`d2/`)

#### How to Build It
1. Run `mkdir d2`, move into it (`cd d2`), and run `npm init -y` to create a default `package.json`.
2. Create `math.js`, `app.js`, `main.js`, `index.html`, and study notes (`Notes.js`).

```text
d2/
├── package.json  # `npm init` output with `"type": "module"` added
├── index.html    # Loads <script src="main.js"></script>
├── math.js       # Named ES Module export: `export function add(a, b)`
├── app.js        # Named ES Module import: `import { add } from './math.js'`
├── main.js       # Async `setTimeout` tests (commented) + raw Node `http` server (CommonJS)
└── Notes.js      # Theory: Sync/Async, Callbacks, Promises, Async/Await, NPM, CJS vs ESM, `fs`, `super`
```

#### Defaults & Common Beginner Confusions
- **Default `npm init`:** Creates `"main": "main.js"` and `"scripts": { "test": ... }`. `npm i <pkg>` creates `node_modules/` and `package-lock.json`. Node includes built-in modules (`http`, `fs`, `console`) with no install needed.
- **Avoid the #1 Module Mistake (`require` vs `import`):**
  - **Without** `"type": "module"` in `package.json`, Node uses **CommonJS** (`const http = require("http")` works; `import` throws a syntax error).
  - **With** `"type": "module"` in `package.json`, Node uses **ES Modules** (`import { add } from "./math.js"` in `app.js` works; `require()` in `main.js` throws `ReferenceError: require is not defined in ES module scope`).
- **Passing a function vs calling it in `setTimeout`:** In `Notes.js`, `setTimeout(hello(), 2000)` runs `hello()` immediately and passes `undefined`! Always pass the function without `()`: `setTimeout(hello, 2000)` or `setTimeout(() => { ... }, 2000)`.
- **CJS vs. ESM Comparison (`Notes.js`):** ESM resolves imports statically (tree-shaking unused code & resolving circular dependencies), allows selective named imports, and works natively in browsers; CommonJS loads at runtime and imports entire module state.
- **Async Evolution:**
  1. **Callbacks:** Pass a function to run later (`cal(1, 2, sum)`). Nesting many async callbacks creates **Callback Hell**.
  2. **Promises:** Represent future completion (`pending`, `resolve`, `reject`), handled with `.then()` and `.catch()`.
  3. **`async`/`await`:** `async` functions always return a Promise; `await` pauses inside the function until the Promise settles.

#### Complete Day 2 Snippets
```json
// d2/package.json (to run `node app.js` with ESM)
{
  "name": "d2",
  "version": "1.0.0",
  "main": "main.js",
  "type": "module"
}
```

```js
// d2/math.js & d2/app.js -> run `node app.js`
export function add(a, b) {
  return a + b;
}

import { add } from "./math.js";
let math = add(2, 3);
console.log(math); // 5
```

```js
// d2/main.js — Non-blocking timers print in order: 1s -> 2s -> 3s
setTimeout(() => console.log("clothes are ready23"), 3000);
setTimeout(() => console.log("clothes are ready1"), 1000);
setTimeout(() => console.log("clothes are ready2"), 2000);

// Raw HTTP server (CommonJS — remove `"type": "module"` or switch to `import http from "http"`)
const http = require("http");
const hostname = "127.0.0.1";
const port = 5000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("hello world \n");
});

server.listen(port, hostname, () => {
  console.log(`server running at http://${hostname}:${port}/`);
});
```

---

### Day 3 — Web Protocols, Rendering & Campus Connect UI (`d3/`, `Assignment/`, `tasks`)

#### How to Build It
1. Build `d3/index.html` (basic HTML elements & unstyled form) -> evolve into `d3/campushome.html` + `d3/style.css` (Flexbox navbar + proper form attributes) -> build the polished theme in `Assignment/index.html` + `Assignment/style.css`.
2. Complete the 7 JS practice problems in `tasks`.

```text
d3/
├── Notes.md         # Internet, WWW, URL anatomy, protocols, HTTP methods, status codes, CSR/SSR/SSG/ISR, validation
├── index.html       # Basic HTML tags (h1-h6, p, div/span, a, ul/ol) + initial login form
├── campushome.html  # Campus Connect navbar + registration form linked to style.css
└── style.css        # `*` box-sizing reset, Flexbox `.navbar`, centered `main`

Assignment/
├── index.html       # Semantic Campusconnect registration page (header, main .box, footer)
└── style.css        # Green (#93c572) Campus Connect theme carried into React (d6/d7)
```

#### Web Concepts & Beginner Form Rules
- **URL Anatomy:** `Https://` (protocol) / `www.` (subdomain) / `google.com` (domain) / `/search` (path) / `?q=react` (query string) -> DNS translates domain name to IP address.
- **Protocols:** `HTTP` (port `80`), `HTTPS` (port `443` + TLS certificate), `TCP/IP`, `DNS`, `FTP` (file transfer), `WebSocket` (full-duplex persistent TCP messaging).
- **HTTP Verbs & Status Families:** `GET` (read), `POST` (create), `PUT` (replace), `PATCH` (partial update, e.g., passwords), `DELETE` (remove). Statuses: `1xx` Info, `2xx` Success, `3xx` Redirect, `4xx` Client Error, `5xx` Server Error.
- **Rendering Strategies:**
  - `CSR` (Client-Side): Browser requests URL -> JS Bundle downloaded -> React Mounts & Renders -> API calls Made -> UI Rendered.
  - `SSR` (Server-Side): Server generates full HTML per request.
  - `SSG` (Static Site): Built into static HTML at build time.
  - `ISR` (Incremental Static Regeneration): Regenerated on demand or schedule.
- **3 Form Mistakes Beginners Make (Fixed from `d3/index.html` -> `campushome.html` -> `Assignment/`):**
  1. `<form>` defaults to `method="GET"` (puts form values in the URL!). Always set `method="post"` when sending sensitive data.
  2. `<input>` is a self-closing/void tag — never write `<input ...>Male</input>`; use `<input type="radio" id="male" name="gender" value="male"><label for="male">Male</label>` so clicking the label selects the button and `value` is actually sent.
  3. Always set `* { box-sizing: border-box; }` (or `box-sizing: border-box` on `width: 100%` inputs) so padding doesn't push inputs wider than their container.

#### Snippets
```html
<!-- Assignment/index.html -->
<header>
  <h2>Campusconnect</h2>
  <nav><a href="#">home</a><a href="#">about</a><a href="#">contact</a></nav>
</header>
<main>
  <form class="box" action="#">
    <h2>Student Registration form</h2>
    <label for="name">Name :</label>
    <input type="text" id="name" name="name" placeholder="Enter your name" required>
    <label for="email">Email :</label>
    <input type="email" id="email" name="email" placeholder="Enter your email" required>
    <label for="password">Password :</label>
    <input type="password" id="password" name="password" placeholder="Enter your password" required>
    <label for="dob">Date of Birth :</label>
    <input type="date" id="dob" name="dob" required>
    <div class="row">
      <label for="gender">Gender :</label>
      <input type="radio" id="male" name="gender" value="male" required>
      <label for="male">Male</label>
      <input type="radio" id="female" name="gender" value="female">
      <label for="female">Female</label>
    </div>
    <div class="row">
      <input type="checkbox" id="terms" name="terms" required>
      <label for="terms">I accept the terms</label>
    </div>
    <button type="submit">Register</button>
  </form>
</main>
<footer><p>This is the page footer.</p></footer>
```

```css
/* d3/style.css -> Assignment/style.css */
* { box-sizing: border-box; margin: 0; padding: 0; }
.navbar { display: flex; justify-content: space-between; align-items: center; background-color: #e6a6a6; padding: 10px 25px; }

/* Assignment/style.css (Campus Connect Theme) */
body { margin: 0; background-color: #ecf0e9; color: #f7f7f7; }
header { background-color: #93c572; padding: 15px 30px; overflow: hidden; color: #ffffff; }
header h2 { float: left; margin: 0; }
nav { float: right; padding-top: 4px; }
.box { max-width: 320px; margin: 0 auto; padding: 20px; background-color: #93c572; border-radius: 7px; }
input[type="text"], input[type="email"], input[type="password"], input[type="date"] {
  width: 100%; box-sizing: border-box; padding: 8px; border-radius: 4px; background-color: #ffffff;
}
```

> **Day 4 Note:** No `d4/` folder exists in the workspace; Day 4 consolidated `Assignment/` and the 7 JS tasks in `tasks` (multiplication arrow fn, vowel count fn, `forEach`, `90+` filter, `1..n` reduce sum/product, `@fullNameLength` username, 5-company array splice).

---

### Day 5 — MongoDB & Mongoose ODM (`d5/`)

#### How to Build It
1. Run `mkdir d5 && cd d5 && npm init -y && npm install mongoose dotenv` (and `npm install -D nodemon`).
2. Make sure MongoDB Community Server is running on `localhost:27017`.
3. Create `mongo.js` and run `node mongo.js`.

```text
d5/
├── package.json  # CommonJS ("main": "mongo.js"), deps: dotenv ^18.0.10, mongoose ^9.13.4, nodemon ^3.1.14
└── mongo.js      # Connects to mongodb://localhost:27017/ASSD and executes CRUD
```

#### Defaults & Beginner Pitfalls
- **Schema vs. Model:** A **Schema** defines field types and validation rules (`required`, `minlength`); a **Model** (`mongoose.model("student", userSchema)`) is the class used to read/write documents.
- **Automatic Pluralization:** `"student"` becomes collection **`students`** in MongoDB, and every document gets `_id` (`ObjectId`) and `__v`.
- **Every DB operation needs `await`:** Database queries take time over the network; without `await`, variables hold unresolved `Promise` objects instead of documents.
- **Update Filter Precision:** In `d5/mongo.js`, `insertMany` creates `{ name: "deep" }`, while `updateOne` searches `{ name: "deepak" }`, which matches 0 documents (`matchedCount: 0`). Always ensure your filter matches an existing field value!

#### Complete Day 5 Snippet
```js
// d5/mongo.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 3 },
  course: { type: String, required: true },
  email: { type: String },
  age: { type: Number },
});

const User = mongoose.model("student", userSchema);

async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/ASSD");
    console.log("mongoDB connected successfully");

    const students = [
      { name: "deep", course: "ASSD" },
      { name: "sai", course: "ABC" },
      { name: "asrit", course: "ASSD" },
      { name: "santosh", course: "CAD" },
    ];
    await User.insertMany(students);                                          // CREATE
    const read = await User.find({ course: "ASSD" });                         // READ
    await User.updateOne({ name: "deepak" }, { $set: { course: "ASSD" } });   // UPDATE
    await User.deleteOne({ name: "deep" });                                   // DELETE
  } catch (error) {
    console.log("error: ", error.message);
  } finally {
    await mongoose.disconnect(); // Always close connection when script exits
  }
}
connectDB();
```

---

### Day 6 — Responsive CSS & React + Vite Setup (`d6/`)

#### How to Build It
1. Practice `@media` queries in `d6/style.css`.
2. Scaffold the React app inside `d6/`:
   ```bash
   npm create vite@latest myapp -- --template react
   cd myapp
   npm install
   npm run dev
   ```
3. Replace Vite's default counter page inside `src/` with your `components/` folder.

```text
d6/
├── Notes                   # React concepts + Vite setup commands
├── index.html & style.css  # Plain HTML form + mobile-first @media (width >= 350px / 750px / 950px)
└── myapp/
    ├── index.html          # [Vite Default] Has <div id="root"></div> & loads /src/main.jsx
    ├── vite.config.js      # [Vite Default] `plugins: [react()]` (serves on http://localhost:5173)
    ├── eslint.config.js    # [Vite Default] ESLint rules
    ├── package.json        # [Vite Default] react ^19.3.1, react-dom ^19.3.1, vite ^8.4.2
    └── src/
        ├── main.jsx        # [Vite Default] createRoot(document.getElementById('root')).render(<App />)
        ├── index.css       # [Modified] Copied Assignment/style.css
        ├── App.css         # [Modified] Assignment/style.css + added `.card` & `.cardorder` Grid
        ├── App.jsx         # [Created] Switches between <Form /> and <Dashboard /> via `isLogin`
        └── components/     # [Created] Nav.jsx, Form.jsx, Dashboard.jsx, Card.jsx, Footer.jsx
```

#### How React Boots & Beginner Rules
- **Boot Chain:** `index.html` (`<div id="root">`) -> `src/main.jsx` (`createRoot`) -> `src/App.jsx` -> renders `<Nav />`, `<Form />` or `<Dashboard />`, `<Footer />`.
- **JSX Rules (HTML vs. React):** Use `className` instead of `class`, `htmlFor` instead of `for`, close `<input ... />`, and wrap sibling tags in a Fragment `<>...</>`.
- **Controlled Inputs & Lifting State Up:** `Form.jsx` keeps `email` and `password` in `useState` (`value={email}` + `onChange={(e) => setEmail(e.target.value)}`). When submitted, `e.preventDefault()` stops page reload and calls `onLogin(email, password)` passed down from `App.jsx` so `App.jsx` can flip `isLogin` to `true` and render `<Dashboard />`. *(Watch out for missing spaces between attributes like `requiredvalue={email}` in Day 6's `Form.jsx` line 26!)*

#### Complete Day 6 Snippets
```css
/* d6/style.css (responsive breakpoints) + d6/myapp/src/App.css (cards) */
@media( width >= 350px){ body{ background-color: #f3a0a0; } h3{ font-size: 15px; } }
@media( width >= 750px){ body{ background-color: #7588c7; } h3{ font-size: 20px; } }
@media( width >= 950px){ body{ background-color: #a2e67b; } h3{ font-size: 30px; } }

.card { margin: 0 auto 2rem auto; display: flex; flex-direction: column; align-items: center; width: 900px; border-radius: 0.25rem; background-color: rgb(115, 145, 211); color: #ffffff; padding: 1.5rem; box-sizing: border-box; }
.cardorder { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1rem; max-width: 900px; margin: 2rem auto; justify-items: center; }
```

```jsx
// d6/myapp/src/App.jsx
import { useState } from "react";
import "./App.css";
import Nav from "./components/Nav";
import Form from "./components/Form";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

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
      {isLogin ? <Dashboard email={email} password={password} /> : <Form onLogin={handleLogin} />}
      <Footer />
    </>
  );
}
export default App;
```

```jsx
// d6/myapp/src/components/Form.jsx, Dashboard.jsx & Card.jsx
export default function Form({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => { e.preventDefault(); onLogin(email, password); };
  return (
    <main>
      <form className="box" onSubmit={handleSubmit}>
        <h2>Student Registration form</h2>
        <label htmlFor="email">Email :</label>
        <input type="email" id="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password :</label>
        <input type="password" id="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
    </main>
  );
}

// Card.jsx
function Card({ image, description, initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const handleLike = () => { setLikes(liked ? likes - 1 : likes + 1); setLiked(!liked); };
  return (
    <div className="card">
      <img src={image} alt="Post" className="card-image" />
      <p className="card-desc">{description}</p>
      <button type="button" className="like-btn" onClick={handleLike}>
        {liked ? "❤️" : "🤍"} {likes} Likes
      </button>
    </div>
  );
}
```

---

### Day 7 — React Router, `localStorage` & Route Guards (`d7/myapp/`, `d8/myapp/`)

#### How to Build It
1. Install React Router: `npm install react-router-dom` (adds `^7.16.0` to `package.json`).
2. Comment out Vite's starter CSS in `src/index.css` so `src/App.css` owns all styling, and add `nav .active { color: #dd4509 }` in `App.css`.
3. Split `Form.jsx` into `Login.jsx` & `Register.jsx`, add `ProtectedRoutes.jsx` & `RoleBasedRoutes.jsx`, and wrap `App.jsx` in `<BrowserRouter>`.

#### Beginner Concepts & Exact Day 7 Evolution
- **`<NavLink>` vs `<a href>`:** `<a href>` reloads the entire webpage and wipes React memory. `<NavLink to="/register">` changes the URL instantly inside the browser and automatically applies `.active` CSS when on that route.
- **How `ProtectedRoutes` & `<Outlet />` Work:** `<Route element={<ProtectedRoutes />}>` wraps private child routes (`/dashboard`). If `localStorage.getItem("user")` is missing, `ProtectedRoutes` returns `<Navigate to="/login" />`; otherwise it returns `<Outlet />` (the slot where `<Dashboard />` renders).
- **`localStorage` Only Stores Strings:** Always convert objects with `JSON.stringify(user)` when saving and `JSON.parse(raw)` when reading.
- **Day 7 -> Day 8 Snapshot (`d8/myapp/`) & Bugs Fixed Later in `final version/`:**
  - `d8/myapp/Dashboard.jsx` fixed post #4's typo `https://pizcsum.photos/...` -> `https://picsum.photos/...`.
  - Remaining bugs left at Day 7 (all resolved in `final version/frontend/`): `App.jsx` called undeclared `setUser(loggedInUser)` and lacked a `/login` route; `Login.jsx` used mock `sampleusers` (with `"stident"` typo); `Register.jsx` bound radio `value={gender}` instead of `"male"`/`"female"`; `Dashboard.jsx` displayed `{password}`; `RoleBasedRoutes.jsx` had duplicate code pasted outside the function after `export default`.

#### Snippets
```jsx
// d7/myapp/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

<BrowserRouter>
  <Nav />
  <Routes>
    <Route path="/" element={<Login onLogin={handleLogin} />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoutes />}>
      <Route path="/dashboard" element={<Dashboard />} />
    </Route>
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
  <Footer />
</BrowserRouter>
```

```jsx
// d7/myapp/src/components/ProtectedRoutes.jsx & RoleBasedRoutes.jsx
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes() {
  const user = localStorage.getItem("user");
  if (!user) return <Navigate to="/login" />;
  return <Outlet />;
}

function RoleBasedRoutes({ allowedRoles }) {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/unauthorised" replace />;
  return <Outlet />;
}
```

---

### Day 8 — Express.js Backend & MVC Hierarchy (`d8/backend/`)

#### How to Build It (Step-by-Step)
1. Create `d8/backend/`, run `npm init -y`, set `"type": "module"` and `"dev": "nodemon server.js"` in `package.json`.
2. Install packages: `npm install express mongoose dotenv` and `npm install -D nodemon`.
3. Create `.env` with `MONGOURL=mongodb://localhost:27017/ASSD`.
4. Organize code into the **MVC + Middleware** hierarchy:

```text
d8/backend/
├── .env                        # Secret DB string (MONGOURL)
├── package.json                # express ^5.3.0, mongoose ^9.13.6, dotenv ^18.0.10, nodemon ^3.1.14
├── config/mongodb.js           # Step 1: Connects Node to MongoDB
├── models/user.js              # Step 2: Defines User schema & collection (`User` -> `users`)
├── middleware/mymiddleware.js  # Step 3: Code that runs BEFORE routes/controllers
├── controllers/auth.js         # Step 4: Validates input, talks to Model, sends JSON response
├── routes/auth.js              # Step 5: Connects URL (`POST /register`) -> controller
└── server.js                   # Step 6: Creates Express `app`, mounts middleware + routes, listens on :5001
```

#### Why Each Folder Exists & How a Request Flows
When a client sends `POST http://localhost:5001/api/auth/register`:
1. `server.js` runs `app.use(express.json())` (**without this, `req.body` is `undefined`!**).
2. `server.js` sees `/api/auth/` -> forwards to `routes/auth.js`.
3. `routes/auth.js` matches `POST /register` -> runs `registerusercontroller` in `controllers/auth.js`.
4. `controllers/auth.js` checks `name`, `email`, `password`, `role` -> calls `User.create(...)` from `models/user.js`.
5. **Middleware Rule:** Every custom middleware `(req, res, next)` must either send a response (`return res.status(401)...`) OR call `next()` — otherwise the client waits forever!

#### Complete Day 8 Snippets
```js
// d8/backend/config/mongodb.js
import "dotenv/config";
import mongoose from "mongoose";

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    console.log("mongodb connected successfully");
  } catch (error) {
    console.log("error in mongo", error.message);
    process.exit(1);
  }
};
export default connectdb;
```

```js
// d8/backend/models/user.js
import mongoose from "mongoose";

export const usermodel = new mongoose.Schema({
  name: { type: String, required: true, minlength: 3 },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  password: { type: String, required: true },
});
export default mongoose.model("User", usermodel);
```

```js
// d8/backend/routes/auth.js & controllers/auth.js & server.js
// routes/auth.js:
router.post("/register", registerusercontroller);

// controllers/auth.js:
export const registerusercontroller = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name) return res.status(400).json({ status: "false", message: "----Invalid data/ missing fields-----name" });
    if (!email) return res.status(400).json({ status: "false", message: "----Invalid data/ missing fields----email" });
    if (!password) return res.status(400).json({ status: "false", message: "----Invalid data/ missing fields-----password" });
    if (!role) return res.status(400).json({ status: "false", message: "----Invalid data/ missing fields-----role" });

    const user = await User.create({ name, email, password, role });
    res.status(200).json({ status: "true", message: "user created successfully.", data: user });
  } catch (error) {
    res.status(500).json({ status: "false", message: "user not created", error: error.message });
  }
};

// server.js:
const app = express();
app.use(express.json());
await connectdb();
app.use("/api/auth/", authRoutes);
app.listen(5001, () => console.log("server is listening on port 5001"));
```

---

### Day 9 — `bcrypt` Password Hashing, Login & Early Models (`d9/`)

#### Changes from Day 8 -> Day 9
1. Install `bcrypt` (`npm install bcrypt`, adds `^6.0.0`).
2. Change server port `5001` -> `5007`, mount auth router at `/api/route/auth` (`routes/authRoutes.js`), and attach global `app.use(mymidware)` in `server.js`.
3. Add `POST /login` (`logincontroller`) alongside `POST /register` (`regcontroller`).
4. Add direct CRUD routes in `server.js`: `GET /getuser`, `DELETE /deleteuser`, `PATCH /updateuser` (`updateOne`), `PUT /updateuserrole` (`replaceOne`).
5. Rename model `"User"` -> `"sampleUser"` (MongoDB collection `sampleusers`), and create early drafts for `models/post.js`, `models/event.js`, and empty `models/comment.js`.

#### Crucial Beginner Rules Learned on Day 9
- **Hashing vs. Encryption:** `bcrypt.hash(password, 10)` uses **10 salt rounds** to create a one-way salted hash. On login, you never "decrypt" it — `bcrypt.compare(plainPassword, user.password)` hashes the login attempt with the same salt and returns `true` or `false`.
- **`PATCH` (`updateOne`) vs `PUT` (`replaceOne`):** `updateOne({ email }, { name })` changes only `name`; `replaceOne({ email }, { name })` replaces the **entire** document (erasing fields not included!).
- **CRITICAL Express Rule (Missing `return` bug in `d9`):** Calling `res.status(400).json(...)` sends the HTTP response **but does NOT stop the JS function**. Always write **`return res.status(...)`** so execution does not fall through and crash with `ERR_HTTP_HEADERS_SENT`!

#### Snippets
```js
// d9/routes/authRoutes.js & controllers/auth.js
router.post("/register", regcontroller);
router.post("/login", logincontroller);

// Registration (regcontroller)
if (typeof email !== "string" || typeof password !== "string") {
  return res.status(400).json({ status: "false", message: "invalid input---------type not match" });
}
const alreadyuser = await sampleUser.findOne({ email });
if (alreadyuser) {
  return res.status(404).json({ status: "false", message: "user already registered" });
}
const hashedpass = await bcrypt.hash(password, 10);
const user = await sampleUser.create({ name, email, password: hashedpass, role });

// Login (logincontroller)
const user = await sampleUser.findOne({ email });
if (!user) return res.status(404).json({ status: "false", message: "user not found in database" });
const isvalidpassword = await bcrypt.compare(password, user.password);
// Note: Day 9 missed `return` here — fixed in `final version/`!
if (!isvalidpassword) return res.status(401).json({ status: "false", message: "invalid password" });
```

---

### Day 10 — CORS, JWT Auth, RBAC & Multer Image Uploads (`d10/`)

#### Changes from Day 9 -> Day 10
1. Install `cors`, `jsonwebtoken`, and `multer` (`npm install cors jsonwebtoken multer`), and add `JWTSECRET=<secret>` to `.env`.
2. Update `logincontroller` to sign a 15-minute JWT (`jwt.sign({ name, id, role }, secret, { expiresIn: "15m" })`).
3. Create `authmiddleware.js` (`verifyToken`), `rolemiddleware.js` (`requireadmin`), `role.js` (`requiredrole`), and `multer.js` (`memoryStorage()`, 2 MB limit).
4. Complete `models/post.js` (`description`, `imagetype`, `imagebufferdata`, `author`, `timestamps`) and `models/event.js` (`title`, `description`, `date`, `venue`, `createdby`, `timestamps`), and create `routes/postRoutes.js` + `controllers/post.js` (`POST /post/createpost`).
5. Enable `cors` in `server.js`, mount `/post`, protect `GET /getuser`, add `GET /findoneuser` (`req.query`) and `GET /findoneuser/:email` (`req.params`).

#### Crucial Beginner Rules Learned on Day 10
- **How CORS Works:** Browsers block `http://localhost:5173` from calling `http://localhost:5007` unless the backend allows that exact origin (`protocol + host + port` must match — `http://localhost:5173` != `https://localhost:5173`!).
- **How JWT Middleware Chains Work:**
  - Client sends header `Authorization: Bearer <token>`.
  - `verifyToken` splits `"Bearer <token>"` at `" "` -> `[1]`, verifies with `JWTSECRET`, attaches `req.user = decoded`, and calls `next()`.
  - **Middleware Order Matters:** Always run `verifyToken` **before** `requireadmin`, because `requireadmin` reads `req.user.role`! And wrap `jwt.verify()` in `try/catch` because it throws an error on expired/bad tokens.
- **`req.body` vs `req.query` vs `req.params` vs `req.file`:**
  - `GET /findoneuser?email=a@b.com` -> `req.query.email`
  - `GET /findoneuser/a@b.com` (`/findoneuser/:email`) -> `req.params.email`
  - `POST` JSON -> `req.body`
  - `POST` `multipart/form-data` (`upload.single("image")`) -> `req.file` (`buffer`, `mimetype`) + text in `req.body`
- **Mongoose `ref` & `model()`:** `ref` must match the exact registered model name (`"sampleUser"`), and schemas must be wrapped in `mongoose.model("event", eventschema)` before a controller can query them. *(All Day 10 gaps—`http` CORS, `try/catch` in `verifyToken`, `return` in `auth.js`, `verifyToken` before `requireadmin` on `/updateuser`, `ref: "sampleUser"`, `event` model export, `comment` model, and `GET`/`DELETE` routes—are fixed and wired in `final version/`.)*

#### Complete Day 10 Snippets
```js
// d10/controllers/auth.js
const payload = { name: user.name, id: user._id, role: user.role };
const token = jwt.sign(payload, process.env.JWTSECRET, { expiresIn: "15m" });
res.status(200).json({ status: "true", message: "user found", token: token });

// d10/middleware/authmiddleware.js & rolemiddleware.js
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ status: false, message: "token not found" });
  const decoded = jwt.verify(token, process.env.JWTSECRET); // Wrap in try/catch in production!
  req.user = decoded;
  next();
};

export const requireadmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ status: false, message: "Access denied, Admins only" });
  }
  next();
};

// d10/middleware/multer.js & routes/postRoutes.js & controllers/post.js
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024 } });
router.post("/createpost", verifyToken, upload.single("image"), createPostcontroller);

const imagebufferdata = req.file ? req.file.buffer : null;
const imagetype = req.file ? req.file.mimetype : null;
const postdata = await post.create({ description, imagebufferdata, imagetype, author: req.user.id });

// d10/server.js (Query vs Route Params)
app.get("/findoneuser", verifyToken, requireadmin, async (req, res) => {
  const { email } = req.query; // matches /findoneuser?email=a@b.com
  // ...
});
app.get("/findoneuser/:email", verifyToken, requireadmin, async (req, res) => {
  const { email } = req.params; // matches /findoneuser/a@b.com
  // ...
});
```

---

## 2. Final Version (`final version/`) — Install All Modules & How to Run

The **`final version/`** folder contains the fixed, connected **`backend/`** (`http://localhost:5007`) and **`frontend/`** (`http://localhost:5173`) with all Day 7 and Day 10 bugs resolved and live API calls wired.

### Install All Needed Modules at Once

| Folder | Packages Installed | Purpose |
| :--- | :--- | :--- |
| **`final version/backend/`** | `express`, `mongoose`, `dotenv`, `bcrypt`, `jsonwebtoken`, `cors`, `multer`, `nodemon` | Express server, MongoDB ODM, `.env` loader, password hashing, JWT auth, CORS, file uploads, auto-restart |
| **`final version/frontend/`** | `react`, `react-dom`, `react-router-dom`, `vite`, `@vitejs/plugin-react`, `eslint` plugins | UI library, DOM renderer, routing, bundler/dev server, linter |

#### Option A — Install Everything from `package.json` (One Command per Folder)
```bash
# 1. Install all backend modules at once
cd "final version/backend"
npm install

# 2. Install all frontend modules at once
cd "../frontend"
npm install
```

#### Option B — Fresh One-Line Install Commands (If Creating from Scratch)
```bash
# Backend: install all packages in one command
npm init -y && npm install express mongoose dotenv bcrypt jsonwebtoken cors multer && npm install -D nodemon

# Frontend: scaffold Vite React + install router in one command
npm create vite@latest frontend -- --template react && cd frontend && npm install && npm install react-router-dom
```

---

### How to Run

1. **Start MongoDB** locally on port `27017` (`mongodb://localhost:27017/ASSD`).
2. **Verify `final version/backend/.env`:**
   ```ini
   MONGOURL=mongodb://localhost:27017/ASSD
   JWTSECRET=<your_jwt_secret>
   PORT=5007
   FRONTENDURL=http://localhost:5173
   ```
3. **Start Backend (Terminal 1 — `http://localhost:5007`):**
   ```bash
   cd "final version/backend"
   npm run dev
   ```
4. **Start Frontend (Terminal 2 — `http://localhost:5173`):**
   ```bash
   cd "final version/frontend"
   npm run dev
   ```
5. **Open in Browser:** Go to `http://localhost:5173` -> register (`/register`) -> log in (`/login`) -> explore Feed (`/dashboard`), Events (`/events`), and Admin User Management (`/admin/users` when signed in as `admin`).

import express from "express";
import cors from "cors";
import { mymidware } from "./middleware/middleware.js";
import dbconnect from "./config/mongodb.js";
import sampleUser from "./models/user.js";
import authorisedroutes from "./routes/authRoutes.js";
import postroutes from "./routes/postRoutes.js";
import eventroutes from "./routes/eventRoutes.js";
import commentroutes from "./routes/commentRoutes.js";
import { verifyToken } from "./middleware/authmiddleware.js";
import { requireadmin } from "./middleware/rolemiddleware.js";

const app = express();
const PORT = process.env.PORT || 5007;

if (!process.env.JWTSECRET) {
  console.error("JWTSECRET is missing in .env");
  process.exit(1);
}

const allowedOrigins = [
  process.env.FRONTENDURL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
  })
);
app.use(express.json());
app.use(mymidware);

await dbconnect();

app.get("/", (req, res) => {
  res.status(200).json({ status: true, message: "Campus Connect API is running" });
});

app.get("/login", (req, res) => {
  res.status(200).send("This is login page api call");
});

// Modular feature routes
app.use("/api/route/auth", authorisedroutes);
app.use("/post", postroutes);
app.use("/event", eventroutes);
app.use("/comment", commentroutes);

// Admin user management endpoints
app.delete("/deleteuser", verifyToken, requireadmin, async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) {
      return res.status(400).json({ status: false, message: "email is missing" });
    }
    const deleteddata = await sampleUser.deleteOne({ email: email.trim().toLowerCase() });
    if (deleteddata.deletedCount === 0) {
      return res.status(404).json({ status: false, message: "user not found" });
    }
    return res.status(200).json({ status: true, message: "User deleted successfully", data: deleteddata });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

app.get("/getuser", verifyToken, requireadmin, async (req, res) => {
  try {
    const users = await sampleUser.find().select("-password");
    return res.status(200).json({ status: true, message: "users fetched successfully", data: users });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// Query params: GET /findoneuser?email=user@example.com
app.get("/findoneuser", verifyToken, requireadmin, async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ status: false, message: "email is missing" });
    }
    const user = await sampleUser.findOne({ email: email.trim().toLowerCase() }).select("-password");
    if (!user) {
      return res.status(404).json({ status: false, message: "no user found" });
    }
    return res.status(200).json({ status: true, message: "user fetched successfully", data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// Route params: GET /findoneuser/user@example.com
app.get("/findoneuser/:email", verifyToken, requireadmin, async (req, res) => {
  try {
    const { email } = req.params;
    if (!email) {
      return res.status(400).json({ status: false, message: "email is missing" });
    }
    const user = await sampleUser.findOne({ email: email.trim().toLowerCase() }).select("-password");
    if (!user) {
      return res.status(404).json({ status: false, message: "no user found" });
    }
    return res.status(200).json({ status: true, message: "user fetched successfully", data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// Partial update (PATCH) - verifies token first, then admin role
app.patch("/updateuser", verifyToken, requireadmin, async (req, res) => {
  try {
    const { email, name } = req.body || {};
    if (!email || !name) {
      return res.status(400).json({ status: false, message: "email or name is missing" });
    }
    const updatedvalue = await sampleUser.updateOne(
      { email: email.trim().toLowerCase() },
      { $set: { name: name.trim() } }
    );
    if (updatedvalue.matchedCount === 0) {
      return res.status(404).json({ status: false, message: "user not found" });
    }
    return res.status(200).json({ status: true, message: "user updated successfully", data: updatedvalue });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// Role update (PUT) - verifies token first, then admin role
app.put("/updateuserrole", verifyToken, requireadmin, async (req, res) => {
  try {
    const { email, role } = req.body || {};
    if (!email || !role) {
      return res.status(400).json({ status: false, message: "email or role is missing" });
    }
    if (!["student", "admin"].includes(role)) {
      return res.status(400).json({ status: false, message: "role must be student or admin" });
    }
    const updatedvalue = await sampleUser.updateOne(
      { email: email.trim().toLowerCase() },
      { $set: { role } }
    );
    if (updatedvalue.matchedCount === 0) {
      return res.status(404).json({ status: false, message: "user not found" });
    }
    return res.status(200).json({ status: true, message: "user role updated successfully", data: updatedvalue });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
});

// Global error handler (e.g., Multer file size / file type / CORS errors)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  return res.status(err.status || 400).json({
    status: false,
    message: err.message || "Something went wrong",
  });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

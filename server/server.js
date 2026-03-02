const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());

// Test Route
app.get("/", (req, res) => {
  res.send("Haseeb.techs API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
const authRoutes = require("./routes/authRoutes");

app.use("/api/admin", authRoutes);
const projectRoutes = require("./routes/projectRoutes");

app.use("/api/projects", projectRoutes);
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contact", contactRoutes);
const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
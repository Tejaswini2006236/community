const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));      // User login/register
app.use("/api/workers", require("./routes/worker")); // Worker details

const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/skilluser", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected via Compass"))
  .catch((err) => console.log(err));
  



 

app.use("/api/bookings", require("./routes/booking")); // Add this line


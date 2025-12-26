require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/virtuhomeDB")
  .then(() => {
    console.log("database connected");
  })
  .catch((error) => {
    console.log("not connected to database");
  });

// Start the server
app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});

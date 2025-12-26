require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Start the server
app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});

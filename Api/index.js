require("dotenv").config();
const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const cors = require("cors");
const { v2: cloudinary } = require("cloudinary");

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

// Set up Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Mongoose schema
const propertySchema = new mongoose.Schema({
  rooms: Number,
  bathrooms: Number,
  area: String,
  address: String,
  images: [{ name: String, url: String }],
  hotspots: [{ pitch: Number, yaw: Number, name: String, linkedImage: String }],
});

const Property = mongoose.model("Property", propertySchema);

const hotspotSchema = new mongoose.Schema({
  pitch: Number,
  yaw: Number,
  text: String,
  image: String, // To associate the hotspot with a specific image
});

const Hotspot = mongoose.model("Hotspot", hotspotSchema);

// Start the server
app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});

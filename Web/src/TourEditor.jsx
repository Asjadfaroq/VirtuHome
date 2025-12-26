import React, { useEffect, useRef, useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";
import { Pannellum } from "pannellum-react";

const TourEditor = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    rooms: "",
    bathrooms: "",
    area: "",
    address: "",
  });
  const [images, setImages] = useState([]);
  const [currentImage, setCurrentImage] = useState(null);
  const [hotspots, setHotspots] = useState([]);
  const [hotspotData, setHotspotData] = useState({
    name: "",
    linkedImage: "",
    pitch: "",
    yaw: "",
  });
  const [pitchYaw, setPitchYaw] = useState({ pitch: 10, yaw: 180 });
  const panoramaRef = useRef(null);
  let viewerInstance = null;

  useEffect(() => {
    if (panoramaRef.current) {
      // Get the Pannellum viewer instance
      viewerInstance = panoramaRef.current.getViewer();
      if (viewerInstance) {
        const handleMouseMove = () => {
          setPitchYaw({
            pitch: viewerInstance.getPitch().toFixed(2),
            yaw: viewerInstance.getYaw().toFixed(2),
          });
        };

        // Attach event listener directly to the Pannellum viewer
        viewerInstance.on("mousemove", handleMouseMove);

        // Clean up event listener on component unmount
        return () => {
          viewerInstance.off("mousemove", handleMouseMove);
        };
      }
    }
  }, []);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImage = {
        file,
        name: "",
        url: URL.createObjectURL(file),
      };
      setImages([...images, newImage]);
    }
  };

  const handleImageNameChange = (idx, name) => {
    const updatedImages = [...images];
    updatedImages[idx].name = name;
    setImages(updatedImages);
  };

  const handleImageSelection = (image) => {
    setCurrentImage(image);
    setHotspots([]); // Reset hotspots when a new image is selected
    // Note: In a real app we might load existing hotspots here
  };

  const handlePannellumClick = (evt) => {
    const { pitch, yaw } = evt;
    setHotspotData({ ...hotspotData, pitch, yaw });
  };

  const handleHotspotAdd = () => {
    if (
      hotspotData.name &&
      hotspotData.linkedImage &&
      hotspotData.pitch &&
      hotspotData.yaw
    ) {
      setHotspots([
        ...hotspots,
        {
          name: hotspotData.name,
          linkedImage: hotspotData.linkedImage,
          pitch: parseFloat(hotspotData.pitch),
          yaw: parseFloat(hotspotData.yaw),
        },
      ]);
      setHotspotData({ name: "", linkedImage: "", pitch: "", yaw: "" });
    } else {
      alert("Please fill in all hotspot fields");
    }
  };

  return (
    <div>
      <Stepper activeStep={activeStep}>
        <Step key="Details">
          <StepLabel>Property Details</StepLabel>
        </Step>
        <Step key="Images">
          <StepLabel>Add 360° Images</StepLabel>
        </Step>
        <Step key="Hotspots">
          <StepLabel>Add Hotspots</StepLabel>
        </Step>
      </Stepper>

      {/* Step 1: Property Details */}
      {activeStep === 0 && (
        <div>
          <Typography variant="h6">Enter Property Details</Typography>
          <TextField
            label="Number of Rooms"
            name="rooms"
            onChange={handleFormChange}
            fullWidth
          />
          <TextField
            label="Number of Bathrooms"
            name="bathrooms"
            onChange={handleFormChange}
            fullWidth
          />
          <TextField
            label="Area"
            name="area"
            onChange={handleFormChange}
            fullWidth
          />
          <TextField
            label="Address"
            name="address"
            onChange={handleFormChange}
            fullWidth
          />
          <Button onClick={handleNext}>Next</Button>
        </div>
      )}

      {/* Step 2: Image Upload */}
      {activeStep === 1 && (
        <div>
          <Typography variant="h6">Upload 360° Images</Typography>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {images.map((img, idx) => (
            <div key={idx}>
              <img
                src={img.url}
                alt={`Preview ${idx}`}
                style={{ width: "100px", margin: "5px" }}
              />
              <TextField
                label="Image Name"
                value={img.name}
                onChange={(e) => handleImageNameChange(idx, e.target.value)}
                fullWidth
              />
            </div>
          ))}
          <Button onClick={handleBack}>Back</Button>
          <Button onClick={handleNext} disabled={images.length === 0}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default TourEditor;

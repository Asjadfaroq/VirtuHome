# VirtuHome

VirtuHome is a powerful virtual tour creation platform designed to help real estate agents and property managers create interactive 360-degree virtual tours for properties.

## Features

- **Property Management**: Easy-to-use form to input property details (rooms, bathrooms, area, address).
- **360° Image Integration**: Upload and view high-quality panoramic images using `pannellum-react`.
- **Interactive Hotspots**: Create walkable tours by linking images together via interactive hotspots.
- **Cloud Storage**: Secure image hosting via Cloudinary.

## Architecture

The project is built using the MERN stack:
- **Web (Frontend)**: React (Vite), Material UI. Located in `Web/`.
- **Api (Backend)**: Node.js, Express. Located in `Api/`.
- **Database**: MongoDB
- **Storage**: Cloudinary

## Getting Started

### Prerequisites
- Node.js
- MongoDB (running locally on port 27017)
- Cloudinary Account (API keys required in `Api/.env`)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd virtuhome
   ```

2. **Run the Setup Script**
   This will install dependencies for both the Web and Api projects.
   ```bash
   ./setup.sh
   ```

3. **Start the Applications**
   This will start both the backend API and the frontend Web server.
   ```bash
   ./start-applications.sh
   ```

   - **Web**: http://localhost:5173
   - **Api**: http://localhost:5000

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

This project is licensed under the ISC License.

# Kandukuri Eekshith Sai - AI Portfolio

A professional, futuristic AI Engineer portfolio website featuring a JARVIS AI assistant, interactive lab design, and comprehensive project showcase.

## Project Structure

This project is organized into a clean full-stack structure:

- `frontend/`: Contains the React source code, components, and styles.
- `backend/`: Contains the Express server logic and API endpoints.
- `public/`: Place your static assets here (images, PDF resume).
- `dist/`: Production build output (generated after running `npm run build`).

## Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm

### 2. Installation
```bash
npm install
```

### 3. Configuration
Create a `.env` file in the root directory and add your Gemini API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Customizing Assets
- **Profile Photo**: Replace the file at `public/profile.jpg` with your own photo.
- **Resume**: Replace the file at `public/resume.pdf` with your professional resume.

### 5. Development
Run the development server (Express + Vite):
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### 6. Production Build
To build the application for production:
```bash
npm run build
```

### 7. Production Start
To start the production server:
```bash
npm start
```

## Technologies Used
- **Frontend**: React, Tailwind CSS, Framer Motion, Three.js, Lucide React
- **Backend**: Node.js, Express
- **AI**: Google Gemini API (@google/genai)
- **Build Tool**: Vite

## Credits
Built with passion by Kandukuri Eekshith Sai.
Developed using Google AI Studio.

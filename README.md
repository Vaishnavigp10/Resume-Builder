# Resume Builder — Local Run Instructions

## Prerequisites
- Node.js (v16+)
- MongoDB running locally (or use MongoDB Atlas)
- Optional: VS Code

## Setup
1. Unzip the project and open the folder in a terminal.
2. Install dependencies:
   ```
   npm install
   ```
3. Create `.env` from `.env.example`:
   ```
   cp .env.example .env
   ```
   Edit `.env` and set `MONGO_URI` if needed.

4. Start MongoDB (on Windows run `mongod` or start the service).
5. Start the server:
   ```
   npm run dev
   ```
   or
   ```
   npm start
   ```

6. Open `http://localhost:4000` in your browser.

## Notes
- The form saves data to MongoDB and also stores the latest form content locally for previewing.
- Resume preview page can be downloaded using browser's Print → Save as PDF.

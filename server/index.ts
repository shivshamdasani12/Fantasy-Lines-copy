// Import the Express framework
import express from 'express';

// Create a new Express application instance
const app = express();

// Define the port the server will run on
// Uses the PORT environment variable if set, otherwise defaults to 3000
const PORT = process.env.PORT || 3000;

// Middleware: Tells Express to automatically parse JSON in incoming requests
app.use(express.json());

// Define a basic GET endpoint for health checks
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running' });
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

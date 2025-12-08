/**
 * 3dec_3 - Node.js Express.js Tutorial Application
 * 
 * This is the main entry point for the Express.js HTTP server.
 * The server hosts two endpoints that return greeting messages.
 * 
 * Endpoints:
 *   GET /hello   - Returns "Hello world"
 *   GET /evening - Returns "Good evening"
 * 
 * Configuration:
 *   PORT - Server port (default: 3000, configurable via environment variable)
 */

// Import the Express.js framework
const express = require('express');

// Create the Express application instance
const app = express();

// Configure the server port from environment variable or use default
const PORT = process.env.PORT || 3000;

/**
 * GET /hello
 * Returns a "Hello world" greeting message
 * 
 * @route GET /hello
 * @returns {string} 200 - "Hello world" plain text response
 */
app.get('/hello', (req, res) => {
  res.send('Hello world');
});

/**
 * GET /evening
 * Returns a "Good evening" greeting message
 * 
 * @route GET /evening
 * @returns {string} 200 - "Good evening" plain text response
 */
app.get('/evening', (req, res) => {
  res.send('Good evening');
});

// Start the HTTP server and listen on the configured port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

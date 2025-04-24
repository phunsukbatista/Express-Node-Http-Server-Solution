var http = require('http');

// Function to handle HTTP requests and responses
function requestHandler(req, res) {
  // Set the response header and status code
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');

  // Handle the root route ("/")
  if (req.url === '/') {
    res.end('Hello World'); // Respond with "Hello World" for root route
  } else {
    res.statusCode = 404;
    res.end('Not Found'); // Return 404 for other routes
  }
}

module.exports = requestHandler; // Export the request handler function

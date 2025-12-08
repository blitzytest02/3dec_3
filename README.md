# 3dec_3

A Node.js tutorial application demonstrating Express.js HTTP endpoints. This project showcases a simple web server with two greeting endpoints.

## Description

This is an educational project that demonstrates:
- Setting up an Express.js web server
- Creating HTTP GET endpoints
- Handling HTTP requests and responses
- Configuring server port via environment variables

## Prerequisites

- Node.js version 18.0.0 or higher
- npm (Node Package Manager)

## Installation

1. Clone the repository or navigate to the project directory:

```bash
cd 3dec_3
```

2. Install dependencies:

```bash
npm install
```

## Usage

Start the server:

```bash
npm start
```

The server will start and display:
```
Server running on port 3000
```

## API Endpoints

### GET /hello

Returns a "Hello world" greeting.

**Request:**
```bash
curl http://localhost:3000/hello
```

**Response:**
- Status: `200 OK`
- Content-Type: `text/plain`
- Body: `Hello world`

### GET /evening

Returns a "Good evening" greeting.

**Request:**
```bash
curl http://localhost:3000/evening
```

**Response:**
- Status: `200 OK`
- Content-Type: `text/plain`
- Body: `Good evening`

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| start | `npm start` | Starts the Express.js server |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | The port number on which the server listens |

### Custom Port Configuration

To run the server on a different port:

```bash
PORT=8080 npm start
```

## Verification Commands

After starting the server, you can verify the endpoints are working correctly:

```bash
# Test the hello endpoint
curl http://localhost:3000/hello
# Expected output: Hello world

# Test the evening endpoint
curl http://localhost:3000/evening
# Expected output: Good evening

# Verify HTTP status code
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/hello
# Expected output: 200

# Check installed dependencies
npm ls express
# Expected: express@5.2.1
```

## Project Structure

```
3dec_3/
├── index.js          # Main application entry point with Express server
├── package.json      # npm manifest with project metadata and dependencies
├── package-lock.json # Dependency lock file
└── README.md         # Project documentation (this file)
```

## Technology Stack

- **Runtime:** Node.js (>=18.0.0)
- **Framework:** Express.js 5.2.1
- **Package Manager:** npm

## License

This project is for educational purposes.

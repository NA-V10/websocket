# WebSocket Chatbot

A simple full-stack chatbot demo built with:

- Node.js + `ws` for the WebSocket backend
- React + Vite for the frontend
- A clean component-based UI with pages, components, hooks, and services

This project is set up for local development and demonstrates how to connect a React chat interface to a WebSocket server with live message updates.

## What This Project Does

- Opens a WebSocket connection from the frontend to the backend
- Shows connection state in the UI
- Lets a user send chat messages from the browser
- Returns a simple assistant-style reply from the server
- Keeps the frontend organized and easy to extend

## Important Note

This is a demo chatbot, not an AI-integrated assistant yet.

The backend currently generates simple server-side replies based on the text you send. If you want, you can later replace that logic with OpenAI or any other AI provider.

## Project Structure

```text
backend/
|-- README.md
|-- backend/
|   |-- package.json
|   `-- server.js
`-- frontend/
    `-- chatbot/
        |-- package.json
        `-- src/
            |-- components/
            |-- hooks/
            |-- pages/
            `-- services/
```

## Tech Stack

### Backend

- Node.js
- `ws`

### Frontend

- React 18
- Vite
- ESLint

## How It Works

1. The React frontend opens a WebSocket connection to the backend.
2. The backend sends a system message when the client connects.
3. When the user sends a message, the frontend sends JSON over the socket.
4. The backend validates the message and returns a structured JSON reply.
5. The frontend renders user, assistant, and system messages in the chat window.

## WebSocket Defaults

By default, the frontend connects to:

```text
ws://<current-host>:8080
```

You can override this with environment variables if needed:

- `VITE_WS_URL`
- `VITE_WS_HOST`
- `VITE_WS_PORT`

## Prerequisites

Make sure you have:

- Node.js 18 or newer
- npm

## Installation

If dependencies are not installed yet, run:

### Backend

```powershell
cd backend
npm install
```

### Frontend

```powershell
cd frontend\chatbot
npm install
```

## Running the Project

You need 2 terminals.

### Terminal 1: Start the backend

From the project root:

```powershell
cd backend
npm start
```

The WebSocket server will run on:

```text
ws://localhost:8080
```

### Terminal 2: Start the frontend

From the project root:

```powershell
cd frontend\chatbot
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Open that URL in the browser.

## Available Scripts

### Backend

Inside `backend/`:

- `npm start` - start the WebSocket server
- `npm run dev` - start the same server in development mode

### Frontend

Inside `frontend/chatbot/`:

- `npm run dev` - start the Vite dev server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint

## Message Format

### Message sent from frontend to backend

```json
{
  "type": "user_message",
  "text": "Hello there"
}
```

### Message sent from backend to frontend

```json
{
  "id": "unique-id",
  "type": "chat_message",
  "sender": "assistant",
  "text": "Hello! I am connected and ready to help.",
  "timestamp": "2026-03-26T10:02:45.419Z"
}
```

## Frontend Organization

The frontend is intentionally split into small folders:

- `src/pages` - page-level screens
- `src/components` - reusable UI pieces
- `src/hooks` - WebSocket connection logic
- `src/services` - helper utilities like socket URL creation and message parsing

This makes the project easier to maintain and scale.

## Current Behavior

- The user message appears instantly in the UI
- The server sends a basic assistant reply
- System and error messages are shown clearly
- The client tries to reconnect if the socket closes

## Verification

The current setup has been checked with:

- `npm run lint` in the frontend
- `npm run build` in the frontend
- `node --check server.js` in the backend
- A local WebSocket round-trip test between the frontend contract and backend server

## Troubleshooting

### The frontend says it is not connected

Make sure the backend is running first on port `8080`.

### Port 8080 is already in use

Stop the process using that port or change the backend port and update the frontend socket configuration.

### The frontend opens but messages do not send

Check the browser console and make sure the backend terminal shows the WebSocket server is running.

### `npm` command not found

Install Node.js first, then restart your terminal.

## Next Improvements

Some easy upgrades you can add later:

- integrate a real AI API
- store message history in a database
- add usernames or chat sessions
- add typing indicators
- add authentication
- deploy frontend and backend separately

## License

This project currently has no custom license file added.

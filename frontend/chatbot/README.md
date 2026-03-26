# Frontend Chatbot

This folder contains the React + Vite frontend for the WebSocket chatbot project.

For the full project guide, setup, and run instructions, see the root README:

- [`../../README.md`](../../README.md)

## Available Scripts

```powershell
npm run dev
npm run build
npm run preview
npm run lint
```

## Frontend Structure

```text
src/
|-- components/
|-- hooks/
|-- pages/
`-- services/
```

## Connection Notes

The frontend connects to the backend WebSocket server automatically.

Default target:

```text
ws://<current-host>:8080
```

Optional environment variables:

- `VITE_WS_URL`
- `VITE_WS_HOST`
- `VITE_WS_PORT`

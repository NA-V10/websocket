const WebSocket = require("ws");

const PORT = 8080;
const wss = new WebSocket.Server({ port: PORT });
const clients = new Set();

function createMessage(sender, text, meta = {}) {
  return JSON.stringify({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: "chat_message",
    sender,
    text,
    timestamp: new Date().toISOString(),
    ...meta,
  });
}

function createReply(text) {
  const normalizedText = text.toLowerCase();

  if (normalizedText.includes("hello") || normalizedText.includes("hi")) {
    return "Hello! I am connected and ready to help. Ask me anything about this demo chat.";
  }

  if (normalizedText.includes("help")) {
    return "You can type any question here and I will send a simple server-side response over WebSocket.";
  }

  if (normalizedText.includes("price") || normalizedText.includes("cost")) {
    return "This demo backend does not manage pricing yet, but the WebSocket connection is working correctly.";
  }

  return `You said: "${text}". The frontend and backend are connected successfully.`;
}

function sendMessage(ws, payload) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(payload);
  }
}

wss.on("connection", (ws) => {
  clients.add(ws);
  console.log(`Client connected. Active clients: ${clients.size}`);

  sendMessage(
    ws,
    createMessage(
      "system",
      "Connected to the chat server. Send a message to begin the conversation."
    )
  );

  ws.on("message", (rawMessage) => {
    let parsedMessage;

    try {
      parsedMessage = JSON.parse(rawMessage.toString());
    } catch (error) {
      sendMessage(
        ws,
        createMessage(
          "system",
          "The server could not read that message. Please send valid JSON text.",
          { type: "error" }
        )
      );
      return;
    }

    const text = parsedMessage?.text?.trim();

    if (!text) {
      sendMessage(
        ws,
        createMessage("system", "Please enter a message before sending.", {
          type: "error",
        })
      );
      return;
    }

    console.log(`Received message: ${text}`);
    sendMessage(ws, createMessage("assistant", createReply(text)));
  });

  ws.on("close", () => {
    clients.delete(ws);
    console.log(`Client disconnected. Active clients: ${clients.size}`);
  });

  ws.on("error", (error) => {
    console.error("WebSocket error:", error.message);
  });
});

console.log(`WebSocket server is running on ws://localhost:${PORT}`);

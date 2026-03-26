import StatusBadge from './StatusBadge'

const STATUS_COPY = {
  connecting: 'Opening a secure WebSocket connection to the backend.',
  connected: 'The chat is live. Send a message and the server will reply instantly.',
  reconnecting: 'Trying to reconnect to the backend automatically.',
  disconnected: 'The connection is closed. Refresh or restart the backend server.',
  error: 'The socket ran into a problem. The client will try to recover.',
}

function ChatHeader({ status, socketUrl }) {
  return (
    <header className="chat-header">
      <div>
        <p className="eyebrow">Realtime Chatbot</p>
        <h1>WebSocket frontend connected to your backend</h1>
        <p className="chat-subtitle">{STATUS_COPY[status] ?? STATUS_COPY.error}</p>
      </div>

      <div className="chat-meta">
        <StatusBadge status={status} />
        <p className="socket-url">{socketUrl}</p>
      </div>
    </header>
  )
}

export default ChatHeader

function formatTime(timestamp) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

const SENDER_LABELS = {
  assistant: 'Assistant',
  system: 'System',
  user: 'You',
}

function ChatMessage({ message }) {
  const messageClassName = [
    'chat-message',
    `chat-message--${message.sender}`,
    message.type === 'error' ? 'chat-message--error' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={messageClassName}>
      <div className="chat-message__card">
        <div className="chat-message__meta">
          <span className="chat-message__sender">
            {SENDER_LABELS[message.sender] ?? 'Message'}
          </span>
          <span className="chat-message__time">{formatTime(message.timestamp)}</span>
        </div>
        <p className="chat-message__text">{message.text}</p>
      </div>
    </article>
  )
}

export default ChatMessage

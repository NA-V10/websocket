import { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'

function MessageList({ messages }) {
  const endOfMessagesRef = useRef(null)

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <section className="message-panel message-panel--empty">
        <div className="message-empty">
          <h2 className="message-empty__title">Waiting for the first message</h2>
          <p className="message-empty__copy">
            Once the backend connection is ready, send a message below to start
            the conversation.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="message-panel" aria-label="Chat messages">
      <div className="message-list">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        <div ref={endOfMessagesRef} />
      </div>
    </section>
  )
}

export default MessageList

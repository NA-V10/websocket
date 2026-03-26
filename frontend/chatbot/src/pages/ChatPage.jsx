import ChatHeader from '../components/ChatHeader'
import MessageComposer from '../components/MessageComposer'
import MessageList from '../components/MessageList'
import QuickActions from '../components/QuickActions'
import { useChatSocket } from '../hooks/useChatSocket'

function ChatPage() {
  const { connectionStatus, messages, sendMessage, socketUrl } = useChatSocket()
  const canSend = connectionStatus === 'connected'

  return (
    <main className="app-shell">
      <div className="app-shell__glow app-shell__glow--one" />
      <div className="app-shell__glow app-shell__glow--two" />

      <section className="chat-card">
        <ChatHeader status={connectionStatus} socketUrl={socketUrl} />
        <QuickActions disabled={!canSend} onSend={sendMessage} />
        <MessageList messages={messages} />
        <MessageComposer disabled={!canSend} onSend={sendMessage} />
      </section>

      <aside className="insight-card">
        <p className="eyebrow">Frontend Structure</p>
        <h2>Organized, simple, and easy to extend</h2>
        <p className="insight-copy">
          This version keeps the chat UI inside reusable components and a
          dedicated page, while the WebSocket logic stays isolated in a small
          custom hook.
        </p>
        <ul className="feature-list">
          <li>Quick action prompts make it easy to test the connection.</li>
          <li>Connection state is visible, so users know when chat is ready.</li>
          <li>Messages are grouped cleanly for user, assistant, and system.</li>
        </ul>
      </aside>
    </main>
  )
}

export default ChatPage

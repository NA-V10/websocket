const PROMPTS = [
  { label: 'Say hello', text: 'Hello there!' },
  { label: 'Ask for help', text: 'Can you help me test this chat?' },
  { label: 'Check server', text: 'Is the WebSocket connection working?' },
]

function QuickActions({ disabled, onSend }) {
  return (
    <section className="quick-actions" aria-label="Quick actions">
      <p className="quick-actions__label">Quick start</p>

      <div className="quick-actions__list">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt.label}
            type="button"
            className="quick-actions__button"
            onClick={() => onSend(prompt.text)}
            disabled={disabled}
          >
            {prompt.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default QuickActions

import { useState } from 'react'

function MessageComposer({ disabled, onSend }) {
  const [draft, setDraft] = useState('')

  const submitDraft = () => {
    const wasSent = onSend(draft)

    if (wasSent) {
      setDraft('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    submitDraft()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submitDraft()
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="chat-input">
        Message
      </label>

      <textarea
        id="chat-input"
        className="composer__input"
        value={draft}
        rows={1}
        placeholder={
          disabled
            ? 'Waiting for the backend connection...'
            : 'Type your message and press Enter'
        }
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />

      <button
        type="submit"
        className="composer__button"
        disabled={disabled || !draft.trim()}
      >
        Send
      </button>
    </form>
  )
}

export default MessageComposer

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createLocalMessage(sender, text, type = 'chat_message') {
  return {
    id: createMessageId(),
    sender,
    text,
    timestamp: new Date().toISOString(),
    type,
  }
}

export function parseIncomingMessage(rawData) {
  try {
    const parsedMessage = JSON.parse(rawData)

    return {
      id: parsedMessage.id ?? createMessageId(),
      sender: parsedMessage.sender ?? 'system',
      text: parsedMessage.text ?? '',
      timestamp: parsedMessage.timestamp ?? new Date().toISOString(),
      type: parsedMessage.type ?? 'chat_message',
    }
  } catch {
    return createLocalMessage('system', String(rawData))
  }
}

export function getSocketUrl() {
  const configuredUrl = import.meta.env.VITE_WS_URL?.trim()

  if (configuredUrl) {
    return configuredUrl
  }

  const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
  const host = import.meta.env.VITE_WS_HOST?.trim() || window.location.hostname
  const port = import.meta.env.VITE_WS_PORT?.trim() || '8080'

  return `${protocol}://${host}:${port}`
}

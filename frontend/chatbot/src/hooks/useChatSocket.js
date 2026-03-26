import { useEffect, useRef, useState } from 'react'
import {
  createLocalMessage,
  getSocketUrl,
  parseIncomingMessage,
} from '../services/chatSocket'

const RECONNECT_DELAY_MS = 2500

export function useChatSocket() {
  const socketRef = useRef(null)
  const reconnectTimerRef = useRef(null)
  const shouldReconnectRef = useRef(true)
  const [messages, setMessages] = useState([])
  const [connectionStatus, setConnectionStatus] = useState('connecting')
  const [socketUrl] = useState(() => getSocketUrl())

  useEffect(() => {
    shouldReconnectRef.current = true

    const connect = (isReconnectAttempt = false) => {
      setConnectionStatus(isReconnectAttempt ? 'reconnecting' : 'connecting')

      const socket = new WebSocket(socketUrl)
      socketRef.current = socket

      socket.onopen = () => {
        setConnectionStatus('connected')
      }

      socket.onmessage = (event) => {
        const incomingMessage = parseIncomingMessage(event.data)

        setMessages((currentMessages) => [
          ...currentMessages,
          incomingMessage,
        ])
      }

      socket.onerror = () => {
        setConnectionStatus('error')
      }

      socket.onclose = () => {
        if (!shouldReconnectRef.current) {
          setConnectionStatus('disconnected')
          return
        }

        setConnectionStatus('reconnecting')
        reconnectTimerRef.current = window.setTimeout(() => {
          connect(true)
        }, RECONNECT_DELAY_MS)
      }
    }

    connect()

    return () => {
      shouldReconnectRef.current = false

      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current)
      }

      if (socketRef.current) {
        socketRef.current.close()
      }
    }
  }, [socketUrl])

  const sendMessage = (text) => {
    const cleanText = text.trim()

    if (!cleanText) {
      return false
    }

    const socket = socketRef.current

    if (!socket || socket.readyState !== WebSocket.OPEN) {
      setMessages((currentMessages) => [
        ...currentMessages,
        createLocalMessage(
          'system',
          'The chat is not connected yet. Please wait a moment and try again.',
          'error',
        ),
      ])
      return false
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      createLocalMessage('user', cleanText),
    ])

    socket.send(
      JSON.stringify({
        type: 'user_message',
        text: cleanText,
      }),
    )

    return true
  }

  return {
    connectionStatus,
    messages,
    sendMessage,
    socketUrl,
  }
}

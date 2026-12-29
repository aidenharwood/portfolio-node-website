import { onScopeDispose, ref } from 'vue'

interface StatusMessage {
  type: 'status'
  state: 'starting' | 'ready' | 'ended'
  message: string
}

/**
 * A shell in a throwaway pod, over the API's /k9s WebSocket. Binary frames are terminal
 * output; text frames are status messages. See websocket-terminal-handler.ts in
 * portfolio-node-api for the other end.
 */
export function useTerminalSession(onOutput: (data: Uint8Array) => void) {
  const state = ref<'idle' | StatusMessage['state']>('idle')
  const message = ref('')
  let socket: WebSocket | null = null

  const send = (data: object) => {
    if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(data))
  }

  function start(cols: number, rows: number) {
    end()
    state.value = 'starting'
    message.value = 'Connecting.'

    const { protocol, host } = window.location
    const ws = new WebSocket(`${protocol === 'https:' ? 'wss' : 'ws'}://${host}/k9s`)
    socket = ws
    ws.binaryType = 'arraybuffer'

    ws.addEventListener('open', () => send({ type: 'init', cols, rows }))
    ws.addEventListener('message', ({ data }) => {
      if (socket !== ws) return
      if (data instanceof ArrayBuffer) return onOutput(new Uint8Array(data))
      const status = JSON.parse(data) as StatusMessage
      if (status.type !== 'status') return
      state.value = status.state
      message.value = status.message
    })
    ws.addEventListener('close', () => {
      if (socket !== ws) return
      socket = null
      if (state.value !== 'ended') {
        message.value = state.value === 'ready' ? 'The connection dropped.' : 'Couldn’t reach the terminal server. Please try again in a minute.'
        state.value = 'ended'
      }
    })
  }

  /** Leave the session. The API deletes the pod as soon as the socket closes. */
  function end() {
    const ws = socket
    socket = null
    ws?.close()
    if (state.value !== 'idle') {
      state.value = 'ended'
      message.value = 'Session ended, and the pod is gone.'
    }
  }

  onScopeDispose(end)

  return {
    state,
    message,
    start,
    end,
    type: (data: string) => send({ type: 'data', data }),
    resize: (cols: number, rows: number) => send({ type: 'resize', cols, rows }),
  }
}

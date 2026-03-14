import { socket } from '@/shared/model'
import { onBeforeMount, onUnmounted, ref } from 'vue'
import { useChatStore } from './chat.store'
import { storeToRefs } from 'pinia'

export type Message = {
  id: string
  room: string
  username: string
  message: string
  time: string
}

export type MessageData = {
  room: string
  username: string
  message: string
}

type UseInitSocketOptions = {
  onConnect?: () => void
  onDisconnect?: () => void
}

export function useChatSocket({ onConnect, onDisconnect }: UseInitSocketOptions) {
  const chatStore = useChatStore()
  const { username, currentRoom } = storeToRefs(chatStore)

  const messages = ref<Message[]>([])

  function sendMessage(data: MessageData) {
    socket.emit('chatMessage', data)
  }

  function joinRoom() {
    socket.emit('joinRoom', {
      id: Date.now().toString(),
      room: currentRoom.value,
      username: username.value,
      message: `User ${username.value} joined ${currentRoom.value}`,
    })
  }

  onBeforeMount(() => {
    console.log('init socket')
    socket.connect()

    socket.on('connect', () => {
      console.log('connected')
      onConnect?.()
    })

    socket.on('disconnect', () => {
      console.log('disconnected')
      onDisconnect?.()
    })

    socket.on('message', (message: Message) => {
      console.log('Message', message)
      messages.value.push(message)
    })
  })

  onUnmounted(() => {
    socket.off('connect')
    socket.off('disconnect')
    socket.off('message')
    socket.disconnect()
  })

  return {
    messages,
    sendMessage,
    joinRoom,
  }
}

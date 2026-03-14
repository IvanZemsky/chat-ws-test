import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChatStore = defineStore('chat', () => {
  const username = ref('')
  const currentRoom = ref('')

  function setUsername(value: string) {
    username.value = value
  }

  function setCurrentRoom(value: string) {
    currentRoom.value = value
  }

  return {
    username,
    setUsername,
    currentRoom,
    setCurrentRoom,
  }
})

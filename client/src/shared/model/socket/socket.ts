import { io } from 'socket.io-client'
import { CONFIG } from '../config'

export const socket = io(CONFIG.API_BASE_URL, {
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
})

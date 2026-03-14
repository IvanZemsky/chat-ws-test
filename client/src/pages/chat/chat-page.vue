<script setup lang="ts">
import { useChatStore } from '@/entities/chat/chat.store'
import { useChatSocket } from '@/entities/chat/model'
import { onBeforeMount, ref } from 'vue'
import { useRoute } from 'vue-router'
import { NButton, NFlex, NH1, NCard, NInput } from 'naive-ui'

const route = useRoute()
const roomId = route.params.chatId as string

const chatStore = useChatStore()
const { messages, sendMessage, joinRoom } = useChatSocket({})

const message = ref('')

onBeforeMount(() => {
  chatStore.setCurrentRoom(roomId)
  joinRoom()
})
</script>

<template>
  <n-flex tag="section" align="center" justify="center" class="chat">
    <n-card class="chat-card">
      <n-flex class="content" vertical>
        <n-h1>Chat {{ roomId }}</n-h1>

        <n-flex class="messages-wrap" vertical>
          {{ '' }}
          <div v-for="message in messages" :key="message.id">
            {{ message.username }}: {{ message.message }}
          </div>
        </n-flex>

        <n-flex :wrap="false" align="center">
          <n-input class="message-input" placeholder="Message" v-model:value="message" />
          <n-button
            :disabled="!message"
            @click="sendMessage({ room: roomId, username: chatStore.username, message: message })"
            >Send</n-button
          >
        </n-flex>
      </n-flex>
    </n-card>
  </n-flex>
</template>

<style scoped>
.chat {
  height: 100vh;
}
.chat-card {
  max-width: 600px;
  max-height: 600px;
  height: 100%;
}
.content {
  height: 100%;
}
.messages-wrap {
  flex-grow: 1;
  padding: 20px;
  background-color: rgb(220, 255, 220);
}
</style>

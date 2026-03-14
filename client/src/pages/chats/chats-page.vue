<script setup lang="ts">
import { useChatStore } from '@/entities/chat/chat.store'
import { NButton, NFlex, NH1, NCard, NInput } from 'naive-ui'
import { RouterLink } from 'vue-router'

const chatStore = useChatStore()
</script>

<template>
  <n-card tag="section" class="chats">
    <n-flex :wrap="false" align="center">
      <n-h1 class="title">Chats</n-h1>
      <n-input class="username-input" placeholder="Username" v-model:value="chatStore.username" />
    </n-flex>
    <n-flex>
      <router-link custom to="/chats/1" v-slot="{ navigate, href }">
        <n-button tag="a" :href="href" @click="navigate">First room</n-button>
      </router-link>
      <router-link custom to="/chats/2" v-slot="{ navigate, href }">
        <n-button tag="a" :href="href" @click="navigate">Second room</n-button>
      </router-link>
    </n-flex>
  </n-card>
</template>

<style scoped>
.title{
  margin-bottom: 0;
}
.username-input {
  max-width: 200px;
}
</style>

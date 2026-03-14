import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'chats',
      component: () => import('@/pages/chats/chats-page.vue'),
    },
    {
      path: '/chats/:chatId',
      name: 'chat',
      component: () => import('@/pages/chat/chat-page.vue'),
    },
  ],
})

export default router

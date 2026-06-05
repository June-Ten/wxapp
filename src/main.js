import { createSSRApp } from 'vue'
import App from './App.vue'
import { setupRouterGuard } from '@/utils/router-guard.js'

export function createApp() {
  const app = createSSRApp(App)
  setupRouterGuard()
  return {
    app,
  }
}

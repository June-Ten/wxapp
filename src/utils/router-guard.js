import { config } from '@/config/index.js'
import { isLoggedIn } from '@/utils/auth.js'

function normalizePath(url) {
  const path = url.split('?')[0]
  return path.startsWith('/') ? path : `/${path}`
}

function needAuth(url) {
  const path = normalizePath(url)
  return !config.whiteList.some((item) => path === item || path.endsWith(item))
}

/** 注册路由拦截：未登录访问需鉴权页面时跳转登录 */
export function setupRouterGuard() {
  const methods = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab']

  methods.forEach((method) => {
    uni.addInterceptor(method, {
      invoke(args) {
        const url = args?.url || ''
        if (!url || !needAuth(url)) return args
        if (isLoggedIn()) return args
        uni.navigateTo({ url: '/pages/login/login' })
        return false
      },
    })
  })
}

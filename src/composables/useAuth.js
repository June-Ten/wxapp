import { ref, computed } from 'vue'
import {
  getToken,
  getUserInfo,
  isLoggedIn,
  clearAuth,
  redirectAfterLogin,
} from '@/utils/auth.js'
import { login as loginApi, wechatLogin as wechatLoginApi, logoutApi } from '@/api/auth.js'
import { getWxLoginCode } from '@/utils/wechat.js'

const token = ref(getToken())
const userInfo = ref(getUserInfo())

export function useAuth() {
  const loggedIn = computed(() => !!token.value)

  async function login(username, password) {
    const res = await loginApi({ username, password })
    token.value = getToken()
    userInfo.value = res.userInfo || getUserInfo()
    redirectAfterLogin()
    return res
  }

  async function loginWithWechat() {
    const code = await getWxLoginCode()
    const res = await wechatLoginApi(code)
    token.value = getToken()
    userInfo.value = res.userInfo || getUserInfo()
    redirectAfterLogin()
    return res
  }

  async function logout() {
    await logoutApi()
    clearAuth()
    token.value = ''
    userInfo.value = null
    uni.reLaunch({ url: '/pages/login/login' })
  }

  function refresh() {
    token.value = getToken()
    userInfo.value = getUserInfo()
  }

  return {
    token,
    userInfo,
    loggedIn,
    login,
    loginWithWechat,
    logout,
    refresh,
  }
}

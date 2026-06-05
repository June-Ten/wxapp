import { config } from '@/config/index.js'

export function getToken() {
  return uni.getStorageSync(config.tokenKey) || ''
}

export function setToken(token) {
  uni.setStorageSync(config.tokenKey, token)
}

export function removeToken() {
  uni.removeStorageSync(config.tokenKey)
}

export function getUserInfo() {
  const raw = uni.getStorageSync(config.userInfoKey)
  if (!raw) return null
  try {
    return typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch {
    return null
  }
}

export function setUserInfo(info) {
  uni.setStorageSync(config.userInfoKey, JSON.stringify(info))
}

export function removeUserInfo() {
  uni.removeStorageSync(config.userInfoKey)
}

export function isLoggedIn() {
  return !!getToken()
}

/** 清除登录态 */
export function clearAuth() {
  removeToken()
  removeUserInfo()
}

/**
 * 校验登录，未登录则跳转登录页
 * @returns {boolean} 是否已登录
 */
export function checkLogin(redirect = true) {
  if (isLoggedIn()) return true
  if (redirect) {
    const pages = getCurrentPages()
    const current = pages[pages.length - 1]
    const route = current ? `/${current.route}` : ''
    if (route !== '/pages/login/login') {
      uni.navigateTo({ url: '/pages/login/login' })
    }
  }
  return false
}

/** 登录成功后返回上一页或首页 */
export function redirectAfterLogin() {
  const pages = getCurrentPages()
  if (pages.length > 1) {
    uni.navigateBack()
  } else {
    uni.switchTab({ url: '/pages/index/index' })
  }
}

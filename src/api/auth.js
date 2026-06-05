import { config } from '@/config/index.js'
import { http } from '@/utils/request.js'
import { setToken, setUserInfo } from '@/utils/auth.js'

/** 模拟微信登录（config.mock 为 true 时使用） */
function mockWechatLogin(code) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const token = `mock_wx_token_${Date.now()}`
      const userInfo = {
        id: 1,
        username: 'wx_user',
        nickname: '微信用户',
        avatar: '',
        openid: `mock_openid_${(code || 'local').slice(0, 8)}`,
      }
      setToken(token)
      setUserInfo(userInfo)
      resolve({ token, userInfo })
    }, 400)
  })
}

/** 模拟登录（config.mock 为 true 时使用） */
function mockLogin(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!username || !password) {
        reject({ message: '请输入账号和密码' })
        return
      }
      const token = `mock_token_${Date.now()}`
      const userInfo = {
        id: 1,
        username,
        nickname: username,
        avatar: '',
      }
      setToken(token)
      setUserInfo(userInfo)
      resolve({ token, userInfo })
    }, 400)
  })
}

/**
 * 登录
 * @param {{ username: string, password: string }} data
 */
export function login(data) {
  if (config.mock) {
    return mockLogin(data.username, data.password)
  }
  return http
    .post('/auth/login', data, { auth: false })
    .then((res) => {
      if (res.token) setToken(res.token)
      if (res.userInfo) setUserInfo(res.userInfo)
      return res
    })
}

/**
 * 微信小程序登录
 * @param {string} code uni.login 返回的临时凭证
 */
export function wechatLogin(code) {
  if (config.mock) {
    return mockWechatLogin(code)
  }
  return http
    .post('/auth/wechat/login', { code }, { auth: false })
    .then((res) => {
      if (res.token) setToken(res.token)
      if (res.userInfo) setUserInfo(res.userInfo)
      return res
    })
}

/** 退出登录 */
export function logoutApi() {
  if (config.mock) {
    return Promise.resolve()
  }
  return http.post('/auth/logout').catch(() => {})
}

/** 获取当前用户信息 */
export function fetchUserInfo() {
  if (config.mock) {
    return Promise.resolve(null)
  }
  return http.get('/user/info')
}

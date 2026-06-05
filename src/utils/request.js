import { config } from '@/config/index.js'
import { getToken, clearAuth } from '@/utils/auth.js'

let loadingCount = 0

function showLoading(title = '加载中...') {
  if (loadingCount === 0) {
    uni.showLoading({ title, mask: true })
  }
  loadingCount++
}

function hideLoading() {
  loadingCount = Math.max(0, loadingCount - 1)
  if (loadingCount === 0) {
    uni.hideLoading()
  }
}

function joinUrl(base, path) {
  const b = (base || '').replace(/\/+$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return b ? `${b}${p}` : p
}

/**
 * 统一请求封装
 * @param {object} options uni.request 参数扩展
 * @param {boolean} [options.showLoading=true]
 * @param {boolean} [options.showError=true]
 * @param {boolean} [options.auth=true] 是否携带 token
 */
export function request(options = {}) {
  const {
    url = '',
    method = 'GET',
    data,
    header = {},
    showLoading: needLoading = true,
    showError = true,
    auth = true,
    timeout = config.timeout,
    ...rest
  } = options

  const token = getToken()
  const reqHeader = {
    'Content-Type': 'application/json',
    ...header,
  }
  if (auth && token) {
    reqHeader.Authorization = `Bearer ${token}`
  }

  if (needLoading) showLoading()

  return new Promise((resolve, reject) => {
    uni.request({
      url: joinUrl(config.baseUrl, url),
      method,
      data,
      header: reqHeader,
      timeout,
      ...rest,
      success(res) {
        const { statusCode, data: body } = res
        if (statusCode === 401) {
          clearAuth()
          uni.showToast({ title: '请重新登录', icon: 'none' })
          setTimeout(() => {
            uni.navigateTo({ url: '/pages/login/login' })
          }, 300)
          reject(new Error('未授权'))
          return
        }
        if (statusCode >= 200 && statusCode < 300) {
          const code = body?.code
          if (code === undefined || code === 0 || code === 200) {
            resolve(body?.data !== undefined ? body.data : body)
          } else {
            const msg = body?.message || body?.msg || '请求失败'
            if (showError) uni.showToast({ title: msg, icon: 'none' })
            reject(body)
          }
        } else {
          const msg = body?.message || `请求错误(${statusCode})`
          if (showError) uni.showToast({ title: msg, icon: 'none' })
          reject(res)
        }
      },
      fail(err) {
        if (showError) {
          uni.showToast({ title: err.errMsg || '网络异常', icon: 'none' })
        }
        reject(err)
      },
      complete() {
        if (needLoading) hideLoading()
      },
    })
  })
}

export const http = {
  get(url, data, options = {}) {
    return request({ url, method: 'GET', data, ...options })
  },
  post(url, data, options = {}) {
    return request({ url, method: 'POST', data, ...options })
  },
  put(url, data, options = {}) {
    return request({ url, method: 'PUT', data, ...options })
  },
  delete(url, data, options = {}) {
    return request({ url, method: 'DELETE', data, ...options })
  },
}

export default request

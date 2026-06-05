/** 应用配置 */
export const config = {
  /** API 根地址，对接后端时修改或通过 .env 设置 VITE_API_BASE_URL */
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  /** 无后端时走本地模拟登录 */
  mock: !import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  tokenKey: 'ACCESS_TOKEN',
  userInfoKey: 'USER_INFO',
  /** 无需登录即可访问的页面路径 */
  whiteList: [
    '/pages/index/index',
    '/pages/category/category',
    '/pages/mine/mine',
    '/pages/login/login',
  ],
}

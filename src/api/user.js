import { http } from '@/utils/request.js'

/** 示例：用户相关接口，按后端路径调整 */
export function getUserProfile() {
  return http.get('/user/profile')
}

export function updateUserProfile(data) {
  return http.put('/user/profile', data)
}

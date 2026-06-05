<template>
  <view class="page">
    <view class="header">
      <text class="title">登录</text>
      <text v-if="mock" class="tip">当前为模拟登录，对接后端请配置 VITE_API_BASE_URL</text>
    </view>

    <!-- #ifdef MP-WEIXIN -->
    <view class="wechat-section">
      <button
        class="wechat-btn"
        :loading="wxLoading"
        :disabled="loading || wxLoading"
        @click="handleWechatLogin"
      >
        微信一键登录
      </button>
    </view>

    <view class="divider">
      <view class="divider-line" />
      <text class="divider-text">或账号密码登录</text>
      <view class="divider-line" />
    </view>
    <!-- #endif -->

    <view class="form">
      <view class="field">
        <text class="label">账号</text>
        <input
          v-model="username"
          class="input"
          type="text"
          placeholder="请输入账号"
          confirm-type="next"
        />
      </view>
      <view class="field">
        <text class="label">密码</text>
        <input
          v-model="password"
          class="input"
          password
          placeholder="请输入密码"
          confirm-type="done"
          @confirm="handleLogin"
        />
      </view>
      <button class="submit" :loading="loading" :disabled="loading || wxLoading" @click="handleLogin">
        登录
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { config } from '@/config/index.js'
import { useAuth } from '@/composables/useAuth.js'

const mock = config.mock
const username = ref('')
const password = ref('')
const loading = ref(false)
const wxLoading = ref(false)
const { login, loginWithWechat } = useAuth()

async function handleLogin() {
  if (!username.value.trim() || !password.value.trim()) {
    uni.showToast({ title: '请输入账号和密码', icon: 'none' })
    return
  }
  loading.value = true
  try {
    await login(username.value.trim(), password.value.trim())
    uni.showToast({ title: '登录成功', icon: 'success' })
  } catch (e) {
    const msg = e?.message || e?.msg || '登录失败'
    uni.showToast({ title: msg, icon: 'none' })
  } finally {
    loading.value = false
  }
}

async function handleWechatLogin() {
  wxLoading.value = true
  try {
    await loginWithWechat()
    uni.showToast({ title: '登录成功', icon: 'success' })
  } catch (e) {
    const msg = e?.message || e?.msg || '微信登录失败'
    uni.showToast({ title: msg, icon: 'none' })
  } finally {
    wxLoading.value = false
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 80rpx 48rpx;
  background: #fff;
}
.header {
  margin-bottom: 64rpx;
}
.title {
  font-size: 48rpx;
  font-weight: 700;
  color: #333;
}
.tip {
  display: block;
  margin-top: 16rpx;
  font-size: 24rpx;
  color: #999;
  line-height: 1.5;
}
.wechat-section {
  margin-bottom: 48rpx;
}
.wechat-btn {
  background: #07c160;
  color: #fff;
  border-radius: 12rpx;
  font-size: 32rpx;
}
.divider {
  display: flex;
  align-items: center;
  margin-bottom: 48rpx;
}
.divider-line {
  flex: 1;
  height: 1rpx;
  background: #e5e5e5;
}
.divider-text {
  margin: 0 24rpx;
  font-size: 24rpx;
  color: #999;
}
.field {
  margin-bottom: 32rpx;
}
.label {
  display: block;
  margin-bottom: 12rpx;
  font-size: 28rpx;
  color: #666;
}
.input {
  height: 88rpx;
  padding: 0 24rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  font-size: 30rpx;
}
.submit {
  margin-top: 48rpx;
  background: #007aff;
  color: #fff;
  border-radius: 12rpx;
  font-size: 32rpx;
}
</style>

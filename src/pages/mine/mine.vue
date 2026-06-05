<template>
  <view class="page">
    <!-- 用户信息头部 -->
    <view class="profile-header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="user-row" @click="onProfileTap">
        <view class="avatar">
          <text class="avatar-text">{{ avatarText }}</text>
        </view>
        <view class="user-info">
          <text class="nickname">{{ displayName }}</text>
          <text class="user-meta">{{ displayRole }}</text>
        </view>
        <text class="header-arrow">›</text>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="menu-section">
      <view class="menu-card">
        <view
          v-for="(item, index) in group1"
          :key="item.label"
          class="menu-item"
          :class="{ 'no-border': index === group1.length - 1 }"
          @click="onMenuTap(item.label)"
        >
          <view class="menu-icon blue">{{ item.icon }}</view>
          <text class="menu-label">{{ item.label }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-card">
        <view
          v-for="(item, index) in group2"
          :key="item.label"
          class="menu-item"
          :class="{ 'no-border': index === group2.length - 1 }"
          @click="onMenuTap(item.label)"
        >
          <view class="menu-icon blue">{{ item.icon }}</view>
          <text class="menu-label">{{ item.label }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-card">
        <view
          v-for="(item, index) in group3"
          :key="item.label"
          class="menu-item"
          :class="{ 'no-border': index === group3.length - 1 }"
          @click="onMenuTap(item.label)"
        >
          <view class="menu-icon blue">{{ item.icon }}</view>
          <text class="menu-label">{{ item.label }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useAuth } from '@/composables/useAuth.js'

const statusBarHeight = ref(0)
const sysInfo = uni.getSystemInfoSync()
statusBarHeight.value = sysInfo.statusBarHeight || 20

const { userInfo, loggedIn, refresh } = useAuth()

const displayName = computed(() => {
  if (loggedIn.value) {
    return userInfo.value?.nickname || userInfo.value?.username || '张三'
  }
  return '张三'
})

const displayRole = computed(() => {
  if (loggedIn.value && userInfo.value?.department) {
    return userInfo.value.department
  }
  return '行政部 | 行政专员'
})

const avatarText = computed(() => {
  const name = displayName.value
  return name.charAt(0)
})

const group1 = [
  { icon: '人', label: '个人信息' },
  { icon: '安', label: '账户与安全' },
  { icon: '锁', label: '修改密码' },
]

const group2 = [
  { icon: '信', label: '我的消息' },
  { icon: '藏', label: '我的收藏' },
]

const group3 = [
  { icon: '帮', label: '帮助与反馈' },
  { icon: '关', label: '关于我们' },
  { icon: '设', label: '设置' },
]

onShow(() => {
  refresh()
})

function onProfileTap() {
  if (!loggedIn.value) {
    uni.navigateTo({ url: '/pages/login/login' })
  }
}

function onMenuTap(label) {
  if (!loggedIn.value && label !== '帮助与反馈' && label !== '关于我们') {
    uni.showModal({
      title: '提示',
      content: '请先登录后再操作',
      confirmText: '去登录',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({ url: '/pages/login/login' })
        }
      },
    })
    return
  }
  uni.showToast({ title: label, icon: 'none' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 48rpx;
}

.profile-header {
  background: linear-gradient(135deg, #1a4f8a 0%, #2563b8 60%, #3a7fd5 100%);
  padding: 32rpx 32rpx 56rpx;
}

.user-row {
  display: flex;
  align-items: center;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-text {
  font-size: 48rpx;
  font-weight: 600;
  color: #2563b8;
}

.user-info {
  flex: 1;
  margin-left: 24rpx;
}

.nickname {
  display: block;
  font-size: 36rpx;
  font-weight: 600;
  color: #fff;
}

.user-meta {
  display: block;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.header-arrow {
  font-size: 40rpx;
  color: rgba(255, 255, 255, 0.6);
}

.menu-section {
  margin: 24rpx 24rpx 0;
}

.menu-card {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx 28rpx;
  border-bottom: 1rpx solid #f0f2f5;
}

.menu-item.no-border {
  border-bottom: none;
}

.menu-icon {
  width: 56rpx;
  height: 56rpx;
  border-radius: 14rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  font-weight: 600;
  color: #fff;
  flex-shrink: 0;
}

.menu-icon.blue {
  background: linear-gradient(135deg, #2563b8 0%, #3a8fd9 100%);
}

.menu-label {
  flex: 1;
  margin-left: 20rpx;
  font-size: 28rpx;
  color: #2c3e50;
}

.menu-arrow {
  font-size: 36rpx;
  color: #c5cad3;
}
</style>

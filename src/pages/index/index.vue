<template>
  <view class="page">
    <!-- 顶部横幅 -->
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="header-top">
        <text class="app-name">行政助手</text>
      </view>
      <view class="banner">
        <view class="banner-text">
          <text class="banner-title">高效行政 · 智能办公</text>
          <text class="banner-sub">让工作更简单</text>
        </view>
        <view class="banner-illus">
          <view class="building b1" />
          <view class="building b2" />
          <view class="building b3" />
        </view>
      </view>
    </view>

    <view class="body">
      <!-- 快捷入口 -->
      <view class="quick-card">
        <view
          v-for="item in quickActions"
          :key="item.id"
          class="quick-item"
          @click="onTap(item.label)"
        >
          <view class="quick-icon-wrap">
            <view class="quick-icon">
              <text class="quick-icon-text">{{ item.icon }}</text>
            </view>
            <view v-if="item.badge" class="badge">{{ item.badge }}</view>
          </view>
          <text class="quick-label">{{ item.label }}</text>
        </view>
      </view>

      <!-- 常用应用 -->
      <view class="section">
        <view class="section-head">
          <text class="section-title">常用应用</text>
        </view>
        <view class="app-grid">
          <view
            v-for="item in commonApps"
            :key="item.id"
            class="app-item"
            @click="onTap(item.label)"
          >
            <view class="app-icon">
              <text>{{ item.icon }}</text>
            </view>
            <text class="app-label">{{ item.label }}</text>
          </view>
        </view>
      </view>

      <!-- 通知公告 -->
      <view class="section">
        <view class="section-head">
          <text class="section-title">通知公告</text>
          <text class="section-more" @click="onTap('查看更多公告')">查看更多 ›</text>
        </view>
        <view class="notice-card">
          <view
            v-for="item in notices"
            :key="item.id"
            class="notice-item"
            @click="onTap(item.title)"
          >
            <view class="notice-dot" />
            <view class="notice-body">
              <text class="notice-title">{{ item.title }}</text>
              <text class="notice-date">{{ item.date }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 日程安排 -->
      <view class="section">
        <view class="section-head">
          <text class="section-title">日程安排</text>
          <text class="section-more" @click="onTap('查看更多日程')">查看更多 ›</text>
        </view>
        <view class="schedule-card" @click="onTap(schedule.title)">
          <view class="schedule-time">
            <text class="time-text">{{ schedule.time }}</text>
          </view>
          <view class="schedule-body">
            <text class="schedule-title">{{ schedule.title }}</text>
            <text class="schedule-location">{{ schedule.location }}</text>
          </view>
          <view class="schedule-status">{{ schedule.status }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const statusBarHeight = ref(0)
const sysInfo = uni.getSystemInfoSync()
statusBarHeight.value = sysInfo.statusBarHeight || 20

const quickActions = [
  { id: 1, icon: '✓', label: '待办事项', badge: 12 },
  { id: 2, icon: '审', label: '审批管理' },
  { id: 3, icon: '铃', label: '通知公告', badge: 3 },
  { id: 4, icon: '日', label: '日程管理' },
]

const commonApps = [
  { id: 1, icon: '会', label: '会议室预约' },
  { id: 2, icon: '物', label: '物品领用' },
  { id: 3, icon: '车', label: '用车申请' },
  { id: 4, icon: '报', label: '报销申请' },
  { id: 5, icon: '访', label: '访客管理' },
  { id: 6, icon: '档', label: '档案管理' },
  { id: 7, icon: '章', label: '用章申请' },
  { id: 8, icon: '…', label: '更多应用' },
]

const notices = [
  { id: 1, title: '关于五一放假安排的通知', date: '2024-04-24' },
  { id: 2, title: '行政部2024年度工作计划发布', date: '2024-04-20' },
  { id: 3, title: '办公区域消防安全检查通知', date: '2024-04-18' },
]

const schedule = {
  time: '10:00',
  title: '行政部周例会',
  location: '会议室A-501',
  status: '进行中',
}

function onTap(label) {
  uni.showToast({ title: label, icon: 'none' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 32rpx;
}

.header {
  background: linear-gradient(135deg, #1a4f8a 0%, #2563b8 55%, #3a7fd5 100%);
  padding: 16rpx 32rpx 48rpx;
}

.header-top {
  padding: 12rpx 0 24rpx;
}

.app-name {
  font-size: 34rpx;
  font-weight: 600;
  color: #fff;
}

.banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.banner-text {
  flex: 1;
}

.banner-title {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #fff;
  line-height: 1.3;
}

.banner-sub {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.banner-illus {
  display: flex;
  align-items: flex-end;
  gap: 8rpx;
  margin-left: 24rpx;
}

.building {
  background: rgba(255, 255, 255, 0.25);
  border-radius: 4rpx 4rpx 0 0;
}

.b1 {
  width: 28rpx;
  height: 48rpx;
}

.b2 {
  width: 36rpx;
  height: 72rpx;
  background: rgba(255, 255, 255, 0.35);
}

.b3 {
  width: 24rpx;
  height: 56rpx;
}

.body {
  margin-top: -24rpx;
  padding: 0 24rpx;
}

.quick-card {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(37, 99, 184, 0.08);
}

.quick-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.quick-icon-wrap {
  position: relative;
}

.quick-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 24rpx;
  background: linear-gradient(135deg, #e8f0fb 0%, #d6e6f9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-icon-text {
  font-size: 40rpx;
  color: #2563b8;
  font-weight: 600;
}

.badge {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  min-width: 32rpx;
  height: 32rpx;
  line-height: 32rpx;
  text-align: center;
  background: #e74c3c;
  color: #fff;
  font-size: 20rpx;
  border-radius: 16rpx;
  padding: 0 8rpx;
}

.quick-label {
  margin-top: 16rpx;
  font-size: 24rpx;
  color: #4a5568;
}

.section {
  margin-top: 24rpx;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
  padding: 0 4rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #2c3e50;
}

.section-more {
  font-size: 24rpx;
  color: #8c95a3;
}

.app-grid {
  display: flex;
  flex-wrap: wrap;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx 8rpx 8rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.app-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 24rpx;
}

.app-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #2563b8 0%, #3a8fd9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30rpx;
  font-weight: 600;
  color: #fff;
}

.app-label {
  margin-top: 12rpx;
  font-size: 22rpx;
  color: #5a6578;
  text-align: center;
  padding: 0 4rpx;
}

.notice-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 8rpx 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.notice-item {
  display: flex;
  align-items: flex-start;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f2f5;
}

.notice-item:last-child {
  border-bottom: none;
}

.notice-dot {
  width: 12rpx;
  height: 12rpx;
  background: #2563b8;
  border-radius: 50%;
  margin-top: 12rpx;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.notice-body {
  flex: 1;
  min-width: 0;
}

.notice-title {
  display: block;
  font-size: 28rpx;
  color: #2c3e50;
  line-height: 1.4;
}

.notice-date {
  display: block;
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #a0aec0;
}

.schedule-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.schedule-time {
  width: 88rpx;
  flex-shrink: 0;
}

.time-text {
  font-size: 32rpx;
  font-weight: 700;
  color: #2563b8;
}

.schedule-body {
  flex: 1;
  margin-left: 16rpx;
  min-width: 0;
}

.schedule-title {
  display: block;
  font-size: 28rpx;
  font-weight: 500;
  color: #2c3e50;
}

.schedule-location {
  display: block;
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #a0aec0;
}

.schedule-status {
  flex-shrink: 0;
  font-size: 22rpx;
  color: #2563b8;
  background: #e8f0fb;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}
</style>

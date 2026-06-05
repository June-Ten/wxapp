<template>
  <view class="page">
    <!-- 顶部 -->
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <text class="header-title">分类</text>
      <view class="search-bar">
        <text class="search-icon">⌕</text>
        <text class="search-placeholder">搜索应用</text>
      </view>
    </view>

    <view class="main">
      <!-- 左侧分类 -->
      <scroll-view class="sidebar" scroll-y>
        <view
          v-for="(cat, index) in categories"
          :key="cat.id"
          class="sidebar-item"
          :class="{ active: activeIndex === index }"
          @click="activeIndex = index"
        >
          <text class="sidebar-text">{{ cat.name }}</text>
        </view>
      </scroll-view>

      <!-- 右侧内容 -->
      <scroll-view class="content" scroll-y :scroll-into-view="scrollTarget">
        <view
          v-for="group in displayGroups"
          :id="'group-' + group.id"
          :key="group.id"
          class="group"
        >
          <text class="group-title">{{ group.name }}</text>
          <view class="icon-grid">
            <view
              v-for="item in group.items"
              :key="item.id"
              class="grid-item"
              @click="onTap(item.name)"
            >
              <view class="grid-icon">
                <text>{{ item.icon }}</text>
              </view>
              <text class="grid-label">{{ item.name }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const statusBarHeight = ref(0)
const sysInfo = uni.getSystemInfoSync()
statusBarHeight.value = sysInfo.statusBarHeight || 20

const activeIndex = ref(0)

const categories = [
  { id: 1, name: '行政管理' },
  { id: 2, name: '人事管理' },
  { id: 3, name: '财务管理' },
  { id: 4, name: '后勤管理' },
  { id: 5, name: '信息管理' },
  { id: 6, name: '其他应用' },
]

const allGroups = [
  {
    id: 1,
    name: '行政管理',
    items: [
      { id: 101, icon: '审', name: '审批管理' },
      { id: 102, icon: '告', name: '通知公告' },
      { id: 103, icon: '会', name: '会议室预约' },
      { id: 104, icon: '章', name: '用章申请' },
      { id: 105, icon: '档', name: '档案管理' },
      { id: 106, icon: '访', name: '访客管理' },
      { id: 107, icon: '日', name: '日程管理' },
      { id: 108, icon: '待', name: '待办事项' },
    ],
  },
  {
    id: 2,
    name: '人事管理',
    items: [
      { id: 201, icon: '员', name: '员工信息' },
      { id: 202, icon: '勤', name: '考勤管理' },
      { id: 203, icon: '假', name: '请假申请' },
      { id: 204, icon: '班', name: '加班申请' },
      { id: 205, icon: '薪', name: '薪资查询' },
      { id: 206, icon: '培', name: '培训管理' },
      { id: 207, icon: '绩', name: '绩效考核' },
      { id: 208, icon: '招', name: '招聘管理' },
    ],
  },
  {
    id: 3,
    name: '财务管理',
    items: [
      { id: 301, icon: '报', name: '报销申请' },
      { id: 302, icon: '费', name: '费用审批' },
      { id: 303, icon: '付', name: '付款申请' },
      { id: 304, icon: '票', name: '发票管理' },
      { id: 305, icon: '预', name: '预算管理' },
      { id: 306, icon: '借', name: '借款申请' },
      { id: 307, icon: '账', name: '账目查询' },
      { id: 308, icon: '审', name: '财务审核' },
    ],
  },
  {
    id: 4,
    name: '后勤管理',
    items: [
      { id: 401, icon: '物', name: '办公用品' },
      { id: 402, icon: '资', name: '固定资产' },
      { id: 403, icon: '修', name: '维修报修' },
      { id: 404, icon: '餐', name: '餐饮管理' },
    ],
  },
  {
    id: 5,
    name: '信息管理',
    items: [
      { id: 501, icon: '邮', name: '内部邮件' },
      { id: 502, icon: '文', name: '文档中心' },
      { id: 503, icon: '知', name: '知识库' },
      { id: 504, icon: '项', name: '项目管理' },
    ],
  },
  {
    id: 6,
    name: '其他应用',
    items: [
      { id: 601, icon: '车', name: '用车申请' },
      { id: 602, icon: '印', name: '印刷申请' },
      { id: 603, icon: '采', name: '采购申请' },
      { id: 604, icon: '更', name: '更多应用' },
    ],
  },
]

const displayGroups = computed(() => {
  const cat = categories[activeIndex.value]
  return allGroups.filter((g) => g.name === cat.name)
})

const scrollTarget = computed(() => {
  const cat = categories[activeIndex.value]
  return 'group-' + cat.id
})

function onTap(name) {
  uni.showToast({ title: name, icon: 'none' })
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

.header {
  background: linear-gradient(135deg, #1a4f8a 0%, #2563b8 100%);
  padding: 16rpx 32rpx 24rpx;
  flex-shrink: 0;
}

.header-title {
  display: block;
  text-align: center;
  font-size: 34rpx;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20rpx;
}

.search-bar {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 18rpx 28rpx;
}

.search-icon {
  font-size: 32rpx;
  color: #a0aec0;
  margin-right: 12rpx;
}

.search-placeholder {
  font-size: 26rpx;
  color: #a0aec0;
}

.main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.sidebar {
  width: 180rpx;
  background: #f0f0f0;
  flex-shrink: 0;
}

.sidebar-item {
  padding: 36rpx 16rpx;
  text-align: center;
  position: relative;
}

.sidebar-item.active {
  background: #fff;
}

.sidebar-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6rpx;
  height: 36rpx;
  background: #2563b8;
  border-radius: 0 4rpx 4rpx 0;
}

.sidebar-text {
  font-size: 26rpx;
  color: #5a6578;
}

.sidebar-item.active .sidebar-text {
  color: #2563b8;
  font-weight: 600;
}

.content {
  flex: 1;
  background: #fff;
  border-radius: 24rpx 0 0 0;
  padding: 24rpx 20rpx 32rpx;
}

.group {
  margin-bottom: 32rpx;
}

.group-title {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 20rpx;
}

.icon-grid {
  display: flex;
  flex-wrap: wrap;
}

.grid-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 28rpx;
}

.grid-icon {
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

.grid-label {
  margin-top: 12rpx;
  font-size: 22rpx;
  color: #5a6578;
  text-align: center;
  padding: 0 4rpx;
}
</style>

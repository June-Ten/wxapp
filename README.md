# 行政助手

基于 **uni-app（Vue 3 + Vite）** 的跨端行政办公 Demo，支持编译为 H5、微信小程序等平台。

## 环境要求

- [Node.js](https://nodejs.org/) 18+（推荐 LTS）
- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)（预览/调试微信小程序时必需）
- 微信小程序 AppID（可使用测试号，见下文）

## 快速开始

```bash
# 安装依赖
npm install

# H5 开发预览
npm run dev:h5

# 微信小程序开发编译（持续监听源码变化）
npm run dev:mp-weixin
```

## 微信小程序：如何打开 uni-app 生成的文件夹

uni-app **不会**直接把源码交给微信开发者工具，需要先编译，再把**编译产物目录**导入微信开发者工具。

### 第一步：编译项目

在项目根目录执行：

```bash
npm run dev:mp-weixin
```

首次运行会自动安装依赖并编译。终端出现编译成功提示后，保持该命令**不要关闭**（开发模式下会监听文件变化并自动重新编译）。

生产环境打包使用：

```bash
npm run build:mp-weixin
```

### 第二步：找到生成的文件夹

编译完成后，微信小程序代码位于：

| 模式 | 目录路径 |
|------|----------|
| 开发模式 `dev:mp-weixin` | `dist/dev/mp-weixin` |
| 生产构建 `build:mp-weixin` | `dist/build/mp-weixin` |

> 请导入 **`mp-weixin` 这一层目录**，不要导入整个 `dist` 或项目根目录。

本项目的完整路径示例（Windows）：

```
E:\Dev\Demo\uniapp_cli_test\my-vue3-project\dist\dev\mp-weixin
```

该目录内应包含 `app.json`、`project.config.json`、`pages` 等文件，这才是微信小程序可识别的项目结构。

### 第三步：用微信开发者工具打开

1. 打开 **微信开发者工具**
2. 点击 **「+」** 或 **「导入项目」**
3. **目录** 选择：`dist/dev/mp-weixin`（或 `dist/build/mp-weixin`）
4. **AppID**：
   - 有正式/测试小程序：填写对应 AppID
   - 无 AppID：选择 **「测试号」** 或 **「使用测试号」**
5. 点击 **「导入」** / **「确定」**

导入成功后即可在模拟器中预览，也可点击 **「预览」** 生成二维码，用手机微信扫码真机调试。

### 第四步：配置 AppID（可选但推荐）

在 `src/manifest.json` 中填写你的小程序 AppID：

```json
"mp-weixin": {
  "appid": "wx_你的AppID",
  "setting": {
    "urlCheck": false
  }
}
```

修改后保存，若 `dev:mp-weixin` 仍在运行，会自动重新编译；然后在微信开发者工具中点击 **「编译」** 刷新即可。

也可复制 `.env.example` 为 `.env`，并按注释配置后端 API 地址。

## 日常开发流程

```
修改 src/ 下的源码
       ↓
npm run dev:mp-weixin 自动重新编译
       ↓
微信开发者工具自动刷新（或手动点「编译」）
       ↓
模拟器 / 真机预览
```

**注意：**

- 请在微信开发者工具中打开 `dist/.../mp-weixin`，**不要**打开 `src/` 或项目根目录
- 每次重新执行 `npm run dev:mp-weixin` 后，若微信开发者工具提示找不到项目，重新将上述目录导入即可
- `dist` 目录为编译产物，已在 `.gitignore` 中忽略，无需提交到 Git

## 项目结构

```
my-vue3-project/
├── src/
│   ├── pages/           # 页面（首页、分类、我的、登录）
│   ├── static/          # 静态资源（TabBar 图标等）
│   ├── manifest.json    # 应用配置（含 mp-weixin AppID）
│   └── pages.json       # 页面路由与 TabBar 配置
├── dist/
│   └── dev/mp-weixin/   # ← 微信开发者工具导入此目录
├── package.json
└── vite.config.js
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev:h5` | H5 开发服务器 |
| `npm run dev:mp-weixin` | 微信小程序开发编译（监听模式） |
| `npm run build:mp-weixin` | 微信小程序生产构建 |
| `npm run build:h5` | H5 生产构建 |

## 页面说明

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `pages/index/index` | 轮播图、快捷入口、常用应用 |
| 分类 | `pages/category/category` | 应用分类浏览 |
| 我的 | `pages/mine/mine` | 个人中心 |
| 登录 | `pages/login/login` | 登录（支持微信登录接口） |

## 常见问题

### 导入后提示「未找到 app.json」

说明选错了目录。请确认选择的是 `dist/dev/mp-weixin`，且已成功执行过 `npm run dev:mp-weixin`。

### 修改代码后小程序没有变化

1. 确认终端里 `dev:mp-weixin` 仍在运行且无编译报错
2. 在微信开发者工具中点击 **「编译」** 或开启 **「自动编译」**
3. 仍无效时可尝试：**工具 → 清除缓存 → 全部清除**，再重新编译

### 请求接口失败 / 域名不在合法列表

正式版小程序需在 [微信公众平台](https://mp.weixin.qq.com/) 配置 **request 合法域名**。本地开发可在 `manifest.json` 的 `mp-weixin.setting` 中设置 `"urlCheck": false`（本项目已默认关闭，仅适用于开发调试）。

### 没有 AppID 能否调试？

可以。导入项目时选择 **测试号** 即可在模拟器和真机上预览大部分功能；发布上线仍需注册小程序并填写正式 AppID。

## 参考链接

- [uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [uni-app 运行到微信小程序](https://uniapp.dcloud.net.cn/quickstart-cli.html#%E8%BF%90%E8%A1%8C%E5%88%B0%E5%BE%8F%E4%BA%8F%E5%BA%8F)
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)

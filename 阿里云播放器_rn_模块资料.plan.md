---
name: 阿里云播放器 RN 模块资料
overview: 面向用户端的 RN 原生视频播放模块：仅实现基础点播/直播播放功能（初始化、设置数据源、播放、暂停、停止、销毁）；支持 Expo，使用 Expo 支持的最新 RN 版本。
todos:
  - id: todo-player-init
    content: 通过 pnpx create-expo-module@latest --local 来初始化module
    status: pending
  - id: todo-player-android
    content: 完善安卓端播放器集成
    status: pending
  - id: todo-player-ios
    content: 完善iOS端播放器集成
    status: pending
isProject: false
---

# 阿里云播放器 React Native 模块 - 完整资料（Expo）

## 0. 范围与约束

- **场景**：用户端视频播放（点播或直播场景），本模块用于 **iOS / Android 用户端**。
- **能力范围**（仅实现以下基础能力）：
  - 播放器 **初始化**、**设置数据源（Url/Vid）**、**准备播放（prepare）**
  - **播放控制**：**播放（start）**、**暂停（pause）**、**停止（stop）**、**重置（reset）**、**销毁（release）**
  - **视图容器**：提供 RN 端的 `<AliPlayerView />` UI 组件用于渲染视频画面。
  - **基础事件监听**：准备完成回调（onPrepared）、播放完成回调（onCompletion）、错误回调（onError）、视频首帧回调（onRenderingStart）。
- **运行环境**：RN 使用 **Expo 支持的最新版本**；模块需 **支持在 Expo 中使用**（通过 **Expo Config Plugin + Development Build**，无法在 Expo Go 中运行）。
- **不实现**：高级功能如：下载、离线播放、多清晰度无缝切换、软硬解动态切换、自定义加密播放、超低延时直播（RTS）、音效处理等（若业务需要再扩展）。

---

## 1. 官方文档索引

| 端           | 链接                                                                         | 说明                            |
| ----------- | -------------------------------------------------------------------------- | ----------------------------- |
| **Android** | [Android 端集成](https://help.aliyun.com/zh/vod/developer-reference/quick-integration-1?spm=a2c4g.11186623.0.0.3cc866f7jih74O) | 主要参考：集成步骤、SDK 依赖、混淆配置、License 配置 |
| **iOS**     | [iOS 端集成](https://help.aliyun.com/zh/vod/developer-reference/integrated-sdk?spm=a2c4g.11186623.help-menu-29932.d_4_2_7_0.659b51690rhO14)         | CocoaPods 集成、License 配置、日志开启  |

在使用 SDK 前，**必须先获取并配置 License** 才可以正常运行播放器。

---

## 2. 环境与依赖

### 2.1 阿里云播放器 SDK

- **Android**  
  - Maven：`https://maven.aliyun.com/repository/releases`  
  - 依赖：`com.aliyun.sdk.android:AliyunPlayer:7.12.0-full`（具体版本可以参考[Android播放器SDK发布历史]）
- **iOS**  
  - CocoaPods：`pod 'AliPlayerSDK_iOS', '7.12.0'`  
  - Xcode 12+，真机 iOS 8.0+

### 2.2 React Native 与 Expo

- **版本对应**（本模块按此版本开发与验证）：

  | 项目           | 版本     |
  | ------------ | ------ |
  | Expo SDK     | 55.0.0 |
  | React Native | 0.83   |
  | React        | 19.2.0 |

---

## 3. SDK 使用顺序（必须遵守）

```mermaid
sequenceDiagram
    participant App
    participant RNModule
    participant NativeSDK

    App->>RNModule: 渲染 <AliPlayerView />
    RNModule->>NativeSDK: create() 创建播放器实例 & 设置显示 View
    App->>RNModule: setSource(url)
    RNModule->>NativeSDK: setUrl(...)
    App->>RNModule: prepare()
    RNModule->>NativeSDK: prepare()
    NativeSDK-->>RNModule: onPrepared
    RNModule-->>App: onPrepared
    App->>RNModule: start()
    RNModule->>NativeSDK: start()
    App->>RNModule: 卸载组件 / release()
    RNModule->>NativeSDK: stop() & release()
```

- **顺序**：创建实例绑定试图 → 设置数据源 → 准备（prepare） → 收到准备成功回调（onPrepared）后开始播放（start） → 处理各类回调（停止、暂停等） → 组件销毁时释放播放器（release）。
- **约束**：必须确保 License 配置正确，否则初始化会失败或起播失败。如果在海外（非中国内地及港澳台）环境，必须配置国际站环境（SEA）。

---

## 4. 本模块需实现的能力

仅实现以下核心控制与视图功能。

### 4.1 核心播放器控制 (方法)

作为 `<AliPlayerView>` 组件暴露的 imperative handle (或直接挂载的 props 方法)：

| 能力   | 说明                                                           | RN 暴露 / 方法名                               |
| ---- | ------------------------------------------------------------ | ----------------------------------------- |
| 设置源 | URL 直播/点播地址                                                  | `setSource(url: string)`                    |
| 准备 | 准备数据源，需等待 `onPrepared` 回调后再 start                           | `prepare()`                               |
| 播放 | 开始播放                                                        | `start()`                               |
| 暂停 | 暂停播放                                                        | `pause()`                               |
| 停止 | 停止播放并销毁当前播放内容                                            | `stop()`                                |
| 销毁 | 释放播放器实例（通常在组件卸载时自动处理）                                 | `release()`                             |

### 4.2 事件监听 (通过 View props 回调)

| 能力       | 说明                                           | RN 回调名                                   |
| -------- | -------------------------------------------- | ----------------------------------------- |
| 准备完成     | SDK 数据准备就绪，可以调用 start 播放                      | `onPrepared`                              |
| 首帧渲染     | 视频第一帧渲染显示时触发（点播/直播适用）                      | `onRenderingStart`                        |
| 播放完成     | 视频播放正常结束（直播源无该事件）                           | `onCompletion`                            |
| 播放错误     | 播放过程中发生异常                                     | `onError` (包含错误码、错误信息)                   |

### 4.3 全局环境及 License 配置

由于 License 配置是针对整个 App 的，暴露静态方法。

| 能力       | 说明                          | RN 暴露                                            |
| -------- | --------------------------- | ------------------------------------------------ |
| 日志控制    | 开启或关闭播放器底层日志                 | `AliPlayer.enableConsoleLog(enable)`               |
| 国际站配置  | 如果是海外业务，需要在播放前调用配置国际站环境       | `AliPlayer.setGlobalEnvironment("SEA")`           |

---

## 5. 项目集成清单（供后续实现时对照）

### 5.1 Expo Config Plugin（必须）

- 模块提供 **Config Plugin**（`plugin/src/index.ts`），供用户在 `app.json` 中配置。
- **Android Plugin** 任务：
  - 更新项目依赖，添加 Maven 仓库：`https://maven.aliyun.com/repository/releases` 以及引入依赖 `com.aliyun.sdk.android:AliyunPlayer:7.12.0-full`。
  - 配置 `AndroidManifest.xml` 权限：`INTERNET`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`, `ACCESS_NETWORK_STATE`。
  - 配置 License meta-data（如果选用 XML 方式）。
  - 添加混淆配置 (ProGuard) 防止播放器核心类被混淆。
- **iOS Plugin** 任务：
  - 更新 Podfile，注入 `pod 'AliPlayerSDK_iOS', '7.12.0'` 相关依赖。
  - 配置 Info.plist 文件添加 `AlivcEnv`（如需国际化）及 License 的相关 Key（如果不通过代码初始化）。

### 5.2 Android 原生层具体要求

- **混淆配置**：
  ```pro
  -keep class com.alivc.**{*;}
  -keep class com.aliyun.**{*;}
  -keep class com.cicada.**{*;}
  -dontwarn com.alivc.**
  -dontwarn com.aliyun.**
  -dontwarn com.cicada.**
  ```

### 5.3 iOS 原生层具体要求

- 5.4.7.1及之后版本的 iOS 播放器 SDK，若主动初始化 License：调用 `[AliPrivateService initLicenseService];`，这将在 RN 暴露的 `initSdk` 或组件生命周期极早期完成。

### 5.4 RN / TS 层资料定义

- 定义 `AliPlayerViewProps` 包含所有暴露的回调和样式属性。
- 封装 `AliPlayerView` 向外暴露 `start()`, `pause()`, `setSource()` 等 imperation handles (使用 React.forwardRef 或直接暴露原生 Module 的方法传入 viewTag)。

---

## 6. 建议的文档产出物

1. **README.md**
  项目简介、功能支持清单、**Expo 使用说明**（Config Plugin 用法）、官方文档链接、安装与配置、License 获取、基本代码示例（如何渲染播放器、设置数据源、获取回调等）。
2. **docs/API.md**
  详细罗列 `<AliPlayerView />` 组件支持的 Props 和 Methods 及响应事件类型；静态方法如 `setGlobalEnvironment`, `enableConsoleLog`。
3. **docs/INTEGRATION.md**
  详细记录 Expo Config Plugin 修改了哪些 Android / iOS 的配置文件，需要申请哪些系统权限，混淆的策略是什么。
4. **docs/DATA-RULES.md** 
  错误码对照等，可引入对阿里云官方返回的特定 Code 查阅链接。

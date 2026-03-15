# Integration Guide

通过 Expo Config Plugin 进行集成配置：`alivc-player-rn` 包含一个 `app.plugin.js` 自动帮你处理以下配置。

## 1. Android 配置

### Maven 仓库和依赖
SDK 依赖自动通过 Expo module plugin 添加在 `android/build.gradle` 中:
```groovy
repositories {
  maven {
    url "https://maven.aliyun.com/repository/releases"
  }
}
dependencies {
  implementation 'com.aliyun.sdk.android:AliyunPlayer:7.12.0-full'
}
```

### 权限 (Permissions)
插件自动向 `AndroidManifest.xml` 中添加以下权限：
- `INTERNET`
- `READ_EXTERNAL_STORAGE`
- `WRITE_EXTERNAL_STORAGE`
- `ACCESS_NETWORK_STATE`

## 2. iOS 配置

### CocoaPods 依赖
SDK 依赖自动通过 Expo module podspec 添加:
```ruby
s.dependency 'AliPlayerSDK_iOS', '7.12.0'
```

### Info.plist
插件支持向 Info.plist 中注入环境变量或 License，例如在 `app.json` 中配置:
```json
"plugins": [
  [
    "alivc-player-rn",
    {
      "licenseKey": "key",
      "licenseFile": "path"
    }
  ]
]
```

## 注意事项
你需要提前确保已经获取了阿里云播放器的 [License 配置](https://help.aliyun.com/zh/vod/developer-reference/quick-integration-1)。

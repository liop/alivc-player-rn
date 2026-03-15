# API Reference

## Components

### `<AlivcPlayerRnView>`

用于渲染视频播放器的核心组件。

#### Props

| Prop | Type | Description |
|---|---|---|
| `url` | `string` | 播放的数据源 (如 RTMP/HTTP 地址)，传入后会自动准备并自动开始播放 |
| `style` | `ViewStyle` | 控制容器样式 |
| `onPrepared` | `(event) => void` | 当数据源准备就绪开始播放时触发 |
| `onRenderingStart` | `(event) => void` | 首帧渲染时触发 |
| `onCompletion` | `(event) => void` | 播放完成时触发（仅点播） |
| `onError` | `(event) => void` | 播放出错时触发，event.nativeEvent 包含 `code` 和 `message` |

#### Methods (通过 `ref` 调用)

| Method | Parameters | Description |
|---|---|---|
| `start` | - | 开始播放 (通常传入 url 后自动播放，暂停后可重新调用恢复) |
| `pause` | - | 暂停播放 |
| `stop` | - | 停止播放 |
| `release` | - | 释放播放器实例资源 (组件销毁时内部也会自动释放) |

> **提示:** 内部已处理断网重连逻辑（例如遇到 4003, 4005, 4008 错误码时，会自动 `stop` 并重新 `prepare` 重连恢复播放）。

---

## Global Methods

### `AliPlayer.enableConsoleLog(enable: boolean)`
开启或关闭底层阿里云播放器 SDK 的日志输出。

### `AliPlayer.setGlobalEnvironment(env: string)`
设置全局环境（如 `SEA` 用于国际站配置）。

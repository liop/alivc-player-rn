# Data Rules & Error Codes

## Events

| Event Name | Native Payload | Trigger Case |
|---|---|---|
| `onPrepared` | `{}` | 数据准备完成可以调用 start |
| `onRenderingStart` | `{}` | 第一帧画面或者第一帧音频即将渲染时回调 |
| `onCompletion` | `{}` | 媒体播放完成时 |
| `onError` | `{ code: string, message: string }` | 播放器底层报错时返回对应错误吗 |

## Error Codes

参考阿里云官方文档获取最新且最全的错误码：
- [Android 错误码参考](https://help.aliyun.com/zh/vod/developer-reference/error-codes-17?spm=a2c4g.11186623.0.0.5186b24bc6G3Wf)
- [iOS 错误码参考](https://help.aliyun.com/zh/vod/developer-reference/error-codes-18?spm=a2c4g.11186623.0.0.999f7dbezJ4Wj)

常见的错误码例如:
- `4103`: 播放器鉴权失败 (License 校验不通过)
- `4005`: 网络异常
- `4003`: URL 无效或者无法访问

# AlivcPlayerRn

阿里云播放器 React Native 模块，支持 Expo，提供基础的点播和直播播放功能。

## 安装

你可以通过本地路径安装这个模块：

```bash
npm install ./modules/alivc-player-rn
```

## 配置 Expo Plugin

在你的 `app.json` 中添加配置：

```json
{
  "expo": {
    "plugins": [
      [
        "alivc-player-rn",
        {
          "licenseKey": "your-license-key",
          "licenseFile": "your-license-file-path"
        }
      ]
    ]
  }
}
```

## 使用示例

```tsx
import { useRef, useEffect } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import { AlivcPlayerRnView, AliPlayer } from 'alivc-player-rn';
import type { AlivcPlayerRnViewRef } from 'alivc-player-rn/src/AlivcPlayerRnView';

export default function App() {
  const playerRef = useRef<AlivcPlayerRnViewRef>(null);

  useEffect(() => {
    AliPlayer.enableConsoleLog(true);
  }, []);

  return (
    <View style={styles.container}>
      <AlivcPlayerRnView
        ref={playerRef}
        style={styles.player}
        url="https://example.com/video.mp4"
        onPrepared={() => {
          console.log('Player prepared & automatically started');
        }}
        onRenderingStart={() => {
          console.log('Rendering started');
        }}
        onError={(event) => {
          console.log('Player Error:', event.nativeEvent.code, event.nativeEvent.message);
        }}
      />
      <Button title="Play" onPress={() => playerRef.current?.start()} />
      <Button title="Pause" onPress={() => playerRef.current?.pause()} />
      <Button title="Stop" onPress={() => playerRef.current?.stop()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  player: { width: '100%', height: 300 }
});
```

更多详细信息，请查看 [API 参考](docs/API.md) 和 [集成指南](docs/INTEGRATION.md)。

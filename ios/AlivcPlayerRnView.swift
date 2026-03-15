import ExpoModulesCore
import AliyunPlayer

class AlivcPlayerRnView: ExpoView, AVPDelegate {
  let onPrepared = EventDispatcher()
  let onRenderingStart = EventDispatcher()
  let onCompletion = EventDispatcher()
  let onError = EventDispatcher()

  private var player: AliPlayer?

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = true
    
    player = AliPlayer()
    player?.isAutoPlay = false
    player?.delegate = self
    player?.playerView = self
  }

  override func layoutSubviews() {
    super.layoutSubviews()
  }

  func setUrl(_ url: String) {
    let source = AVPUrlSource()
    source.playerUrl = URL(string: url)
    player?.setUrlSource(source)
    player?.isAutoPlay = true
    player?.prepare()
  }

  func start() {
    player?.start()
  }

  func pause() {
    player?.pause()
  }

  func stop() {
    player?.stop()
  }

  func releasePlayer() {
    player?.stop()
    player?.destroy()
    player = nil
  }

  // MARK: - AVPDelegate

  func onPlayerEvent(_ player: AliPlayer!, eventType: AVPEventType) {
    switch eventType {
    case AVPEventPrepareDone:
      onPrepared([:])
    case AVPEventFirstRenderedStart:
      onRenderingStart([:])
    case AVPEventCompletion:
      onCompletion([:])
    default:
      break
    }
  }

  func onError(_ player: AliPlayer!, errorModel: AVPErrorModel!) {
    let codeStr = String(errorModel.code)
    onError([
      "code": codeStr,
      "message": errorModel.message ?? "unknown error"
    ])
    
    // Auto reconnect on network error (like  AVPErrorLoadingTimeout(4008) or other network errors)
    if codeStr == "4003" || codeStr == "4005" || codeStr == "4008" {
      player.stop()
      player.prepare()
    }
  }
  
  deinit {
    releasePlayer()
  }
}

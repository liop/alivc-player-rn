import ExpoModulesCore
import AliyunPlayer

public class AlivcPlayerRnModule: Module {
  public func definition() -> ModuleDefinition {
    Name("AlivcPlayerRn")

    Function("enableConsoleLog") { (enable: Bool) in
      AliPlayerGlobalSettings.enableConsoleLog(enable)
    }

    Function("setGlobalEnvironment") { (env: String) in
      // Set global environment if applicable for iOS AliPlayer
      // Usually config over AliPlayerGlobalSettings or AlivcBase
    }

    View(AlivcPlayerRnView.self) {
      Events("onPrepared", "onRenderingStart", "onCompletion", "onError")

      Prop("url") { (view: AlivcPlayerRnView, url: String) in
        view.setUrl(url)
      }

      AsyncFunction("start") { (view: AlivcPlayerRnView) in
        view.start()
      }
      
      AsyncFunction("pause") { (view: AlivcPlayerRnView) in
        view.pause()
      }
      
      AsyncFunction("stop") { (view: AlivcPlayerRnView) in
        view.stop()
      }
      
      AsyncFunction("release") { (view: AlivcPlayerRnView) in
        view.releasePlayer()
      }
    }
  }
}

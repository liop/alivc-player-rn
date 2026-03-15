package expo.modules.alivcplayerrn

import com.aliyun.player.AliPlayerGlobalSettings
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class AlivcPlayerRnModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("AlivcPlayerRn")

    Function("enableConsoleLog") { enable: Boolean ->
      AliPlayerGlobalSettings.enableConsoleLog(enable)
    }

    Function("setGlobalEnvironment") { env: String ->
      // AliPlayerGlobalSettings.setEnvironment(if (env == "SEA") GlobalSettings.ENVIRONMENT_SEA else GlobalSettings.ENVIRONMENT_CN)
      // Different versions might have different APIs for global environment.
      // E.g. com.aliyun.player.AliPlayerGlobalSettings.setEnvironment(env)
    }

    View(AlivcPlayerRnView::class) {
      Events("onPrepared", "onRenderingStart", "onCompletion", "onError")

      Prop("url") { view: AlivcPlayerRnView, url: String ->
        view.setUrl(url)
      }

      AsyncFunction("start") { view: AlivcPlayerRnView ->
        view.start()
      }
      AsyncFunction("pause") { view: AlivcPlayerRnView ->
        view.pause()
      }
      AsyncFunction("stop") { view: AlivcPlayerRnView ->
        view.stop()
      }
      AsyncFunction("release") { view: AlivcPlayerRnView ->
        view.release()
      }
    }
  }
}

package expo.modules.alivcplayerrn

import android.content.Context
import android.view.SurfaceHolder
import android.view.SurfaceView
import android.widget.FrameLayout
import com.aliyun.player.AliPlayer
import com.aliyun.player.AliPlayerFactory
import com.aliyun.player.source.UrlSource
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

class AlivcPlayerRnView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
    private val onPrepared by EventDispatcher()
    private val onRenderingStart by EventDispatcher()
    private val onCompletion by EventDispatcher()
    private val onError by EventDispatcher()

    private var player: AliPlayer? = null
    private val surfaceView: SurfaceView = SurfaceView(context)

    init {
        surfaceView.layoutParams = FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT, 
            FrameLayout.LayoutParams.MATCH_PARENT
        )
        addView(surfaceView)

        player = AliPlayerFactory.createAliPlayer(context.applicationContext)
        player?.isAutoPlay = false

        surfaceView.holder.addCallback(object : SurfaceHolder.Callback {
            override fun surfaceCreated(holder: SurfaceHolder) {
                player?.setDisplay(holder)
            }
            override fun surfaceChanged(holder: SurfaceHolder, format: Int, width: Int, height: Int) {
                player?.surfaceChanged()
            }
            override fun surfaceDestroyed(holder: SurfaceHolder) {
                player?.setDisplay(null)
            }
        })

        player?.setOnPreparedListener {
            onPrepared(mapOf<String, Any>())
        }
        player?.setOnRenderingStartListener {
            onRenderingStart(mapOf<String, Any>())
        }
        player?.setOnCompletionListener {
            onCompletion(mapOf<String, Any>())
        }
        player?.setOnErrorListener { errorInfo ->
            val codeStr = errorInfo.code?.value?.toString() ?: "unknown"
            onError(mapOf(
                "code" to codeStr,
                "message" to (errorInfo.msg ?: "unknown error")
            ))
            
            // Auto reconnect on network error (like 4003 or 4005, RTMP disconnect)
            if (codeStr == "4003" || codeStr == "4005" || codeStr == "4008") {
                 player?.stop()
                 player?.prepare()
            }
        }
    }

    fun setUrl(url: String) {
        val urlSource = UrlSource()
        urlSource.uri = url
        player?.setDataSource(urlSource)
        player?.isAutoPlay = true
        player?.prepare()
    }

    fun start() {
        player?.start()
    }

    fun pause() {
        player?.pause()
    }

    fun stop() {
        player?.stop()
    }

    fun release() {
        player?.release()
        player = null
    }

    override fun onDetachedFromWindow() {
        super.onDetachedFromWindow()
        release()
    }
}

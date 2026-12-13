package com.seasonedtree.arborcert

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.util.Base64
import android.view.ViewGroup
import android.webkit.DownloadListener
import android.webkit.JavascriptInterface
import android.webkit.URLUtil
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import java.io.ByteArrayInputStream
import java.io.File
import java.net.URLDecoder
import java.nio.charset.StandardCharsets
import java.time.LocalDate

class MainActivity : ComponentActivity() {

    private lateinit var webView: WebView
    private var pendingFileChooserCallback: ValueCallback<Array<Uri>>? = null
    private var pendingExportPayload: ExportPayload? = null

    private data class ExportPayload(
        val fileName: String,
        val mimeType: String,
        val bytes: ByteArray,
    )

    // Native file picker for JSON backup import (<input type="file" accept=".json">)
    private val openDocumentLauncher = registerForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        val callback = pendingFileChooserCallback
        pendingFileChooserCallback = null
        if (uri != null) {
            callback?.onReceiveValue(arrayOf(uri))
        } else {
            callback?.onReceiveValue(null)
        }
    }

    // Native "Save to Downloads / Files" picker for JSON backup export
    private val createDocumentLauncher = registerForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri: Uri? ->
        val payload = pendingExportPayload
        pendingExportPayload = null
        if (uri == null || payload == null) return@registerForActivityResult

        runCatching {
            contentResolver.openOutputStream(uri)?.use { out ->
                out.write(payload.bytes)
                out.flush()
            } ?: error("Unable to open destination stream")
            Toast.makeText(
                this,
                "Backup saved (${payload.fileName})",
                Toast.LENGTH_SHORT
            ).show()
        }.onFailure {
            shareExportViaSheet(payload)
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(FOREST_BG_COLOR),
            navigationBarStyle = SystemBarStyle.dark(FOREST_BG_COLOR),
        )
        super.onCreate(savedInstanceState)
        applySystemBarColors()

        val assetLoader = WebViewAssetLoader.Builder()
            .setDomain(ASSET_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        val rootContainer = FrameLayout(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT,
            )
            setBackgroundColor(FOREST_BG_COLOR)
        }

        // Pad safe area for status bar, camera cutout, gesture navigation bar, and soft keyboard (IME)
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, windowInsets ->
            val bars = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }

        webView = WebView(this).apply {
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT,
            )
            setBackgroundColor(PAPER_BG_COLOR)
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false

            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                databaseEnabled = true
                mediaPlaybackRequiresUserGesture = false
                allowFileAccess = false
                // Required so FileReader in WebView can read the content:// URI picked via OpenDocument
                allowContentAccess = true
                // Permitted at WebView level so https://appassets.androidplatform.net can fetch()
                // user-configured local LAN / Crook Tether Ollama or LM Studio HTTP endpoints;
                // public-internet cleartext HTTP remains strictly blocked in shouldInterceptRequest.
                mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
                setSupportZoom(false)
                builtInZoomControls = false
                displayZoomControls = false
                textZoom = 100
            }

            addJavascriptInterface(ArborCertDownloadBridge(), JS_BRIDGE_NAME)

            if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
                WebViewCompat.addDocumentStartJavaScript(
                    this,
                    BLOB_EXPORT_HOOK_JS,
                    setOf("https://$ASSET_HOST"),
                )
            }

            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest,
                ): WebResourceResponse? {
                    val uri = request.url ?: return null
                    val host = uri.host.orEmpty()

                    if (host.equals(ASSET_HOST, ignoreCase = true)) {
                        val path = uri.path.orEmpty()
                        if (path == "/assets/sw.js") {
                            // Bundled APK assets are already 100% local via WebViewAssetLoader;
                            // serve a cache-clearing no-op SW so in-place APK updates always load fresh bundles.
                            return WebResourceResponse(
                                "application/javascript",
                                "UTF-8",
                                ByteArrayInputStream(NOOP_SW_JS.toByteArray(StandardCharsets.UTF_8)),
                            )
                        }
                        val normalizedUri = if (path == "/assets" || path == "/assets/" || path == "/") {
                            Uri.parse(START_URL)
                        } else {
                            uri
                        }
                        return assetLoader.shouldInterceptRequest(normalizedUri)
                    }

                    // Block cleartext HTTP to public internet hosts while letting local LAN / Crook Tether pass through.
                    if (uri.scheme.equals("http", ignoreCase = true) && !isLocalOrTetherHost(host)) {
                        return WebResourceResponse(
                            "text/plain",
                            "UTF-8",
                            403,
                            "Cleartext HTTP blocked for public hosts",
                            emptyMap(),
                            ByteArrayInputStream(ByteArray(0)),
                        )
                    }

                    return null
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest,
                ): Boolean {
                    if (!request.isForMainFrame) return false
                    val uri = request.url ?: return false
                    val scheme = uri.scheme?.lowercase().orEmpty()
                    val host = uri.host.orEmpty()

                    if ((scheme == "https" || scheme == "http") && host.equals(ASSET_HOST, ignoreCase = true)) {
                        return false
                    }

                    if (scheme == "https" || scheme == "http" || scheme == "mailto" || scheme == "tel") {
                        openInExternalApp(uri)
                        return true
                    }

                    return true
                }

                override fun onPageStarted(view: WebView, url: String?, favicon: android.graphics.Bitmap?) {
                    super.onPageStarted(view, url, favicon)
                    if (!WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT) &&
                        url?.startsWith("https://$ASSET_HOST/") == true
                    ) {
                        view.evaluateJavascript(BLOB_EXPORT_HOOK_JS, null)
                    }
                }
            }

            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    webView: WebView?,
                    filePathCallback: ValueCallback<Array<Uri>>?,
                    fileChooserParams: FileChooserParams?,
                ): Boolean {
                    pendingFileChooserCallback?.onReceiveValue(null)
                    pendingFileChooserCallback = filePathCallback

                    val requestedTypes = fileChooserParams?.acceptTypes
                        ?.filter { it.isNotBlank() }
                        .orEmpty()
                    val wantsJson = requestedTypes.isEmpty() || requestedTypes.any {
                        it.contains("json", ignoreCase = true)
                    }
                    val mimeTypes = if (wantsJson) {
                        arrayOf("application/json", "text/json", "text/plain", "application/octet-stream", "*/*")
                    } else {
                        arrayOf("*/*")
                    }

                    return try {
                        openDocumentLauncher.launch(mimeTypes)
                        true
                    } catch (_: ActivityNotFoundException) {
                        pendingFileChooserCallback = null
                        filePathCallback?.onReceiveValue(null)
                        Toast.makeText(
                            this@MainActivity,
                            "No file picker available on this device.",
                            Toast.LENGTH_SHORT
                        ).show()
                        false
                    }
                }
            }

            setDownloadListener(
                DownloadListener { url, _, contentDisposition, mimeType, _ ->
                    val suggestedName = sanitizeFileName(
                        URLUtil.guessFileName(url, contentDisposition, mimeType.ifBlank { "application/json" })
                    )
                    when {
                        url.startsWith("data:", ignoreCase = true) -> {
                            handleDataUriExport(suggestedName, url)
                        }
                        url.startsWith("blob:", ignoreCase = true) -> {
                            val escapedUrl = url.replace("\\", "\\\\").replace("'", "\\'")
                            val escapedName = suggestedName.replace("\\", "\\\\").replace("'", "\\'")
                            evaluateJavascript(
                                """
                                (function() {
                                  fetch('$escapedUrl').then(function(r) { return r.blob(); }).then(function(b) {
                                    var fr = new FileReader();
                                    fr.onloadend = function() {
                                      var s = String(fr.result || '');
                                      var i = s.indexOf(',');
                                      window.$JS_BRIDGE_NAME.saveBase64Download(
                                        '$escapedName',
                                        b.type || 'application/json',
                                        i >= 0 ? s.slice(i + 1) : ''
                                      );
                                    };
                                    fr.readAsDataURL(b);
                                  });
                                })();
                                """.trimIndent(),
                                null,
                            )
                        }
                        url.startsWith("https://", ignoreCase = true) -> {
                            openInExternalApp(Uri.parse(url))
                        }
                    }
                }
            )
        }

        rootContainer.addView(webView)
        setContentView(rootContainer)

        onBackPressedDispatcher.addCallback(
            this,
            object : OnBackPressedCallback(true) {
                override fun handleOnBackPressed() {
                    if (webView.canGoBack()) {
                        webView.goBack()
                    } else {
                        finish()
                    }
                }
            },
        )

        if (savedInstanceState == null) {
            webView.loadUrl(START_URL)
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        if (::webView.isInitialized) {
            webView.saveState(outState)
        }
    }

    override fun onDestroy() {
        pendingFileChooserCallback?.onReceiveValue(null)
        pendingFileChooserCallback = null
        if (::webView.isInitialized) {
            (webView.parent as? ViewGroup)?.removeView(webView)
            webView.stopLoading()
            webView.destroy()
        }
        super.onDestroy()
    }

    @Suppress("DEPRECATION")
    private fun applySystemBarColors() {
        window.statusBarColor = FOREST_BG_COLOR
        window.navigationBarColor = FOREST_BG_COLOR
        WindowInsetsControllerCompat(window, window.decorView).apply {
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }
    }

    private fun openInExternalApp(uri: Uri) {
        runCatching {
            startActivity(
                Intent(Intent.ACTION_VIEW, uri).apply {
                    addCategory(Intent.CATEGORY_BROWSABLE)
                }
            )
        }.onFailure {
            Toast.makeText(this, "No browser found to open link.", Toast.LENGTH_SHORT).show()
        }
    }

    private fun sanitizeFileName(raw: String?): String {
        val fallback = "arborcert-progress-${LocalDate.now()}.json"
        val cleaned = raw
            ?.trim()
            ?.replace(Regex("[^A-Za-z0-9._-]"), "_")
            ?.trim('_')
            .orEmpty()
        if (cleaned.isBlank() || cleaned == "downloadfile.bin") return fallback
        return if (cleaned.endsWith(".json", ignoreCase = true)) cleaned else "$cleaned.json"
    }

    private fun handleDataUriExport(fileName: String, dataUri: String) {
        val commaIndex = dataUri.indexOf(',')
        if (commaIndex < 0) return
        val header = dataUri.substring(5, commaIndex)
        val body = dataUri.substring(commaIndex + 1)
        val mimeType = header.substringBefore(';').ifBlank { "application/json" }
        val bytes = runCatching {
            if (header.contains(";base64", ignoreCase = true)) {
                Base64.decode(body, Base64.DEFAULT)
            } else {
                URLDecoder.decode(body, StandardCharsets.UTF_8.name())
                    .toByteArray(StandardCharsets.UTF_8)
            }
        }.getOrNull() ?: return

        promptSaveOrShareExport(
            ExportPayload(
                fileName = sanitizeFileName(fileName),
                mimeType = mimeType,
                bytes = bytes,
            )
        )
    }

    private fun promptSaveOrShareExport(payload: ExportPayload) {
        runOnUiThread {
            pendingExportPayload = payload
            try {
                createDocumentLauncher.launch(payload.fileName)
            } catch (_: ActivityNotFoundException) {
                pendingExportPayload = null
                shareExportViaSheet(payload)
            }
        }
    }

    private fun shareExportViaSheet(payload: ExportPayload) {
        runCatching {
            val exportDir = File(cacheDir, "exports").apply { mkdirs() }
            val exportFile = File(exportDir, payload.fileName)
            exportFile.writeBytes(payload.bytes)
            val contentUri = FileProvider.getUriForFile(
                this,
                "$packageName.fileprovider",
                exportFile,
            )
            val shareIntent = Intent(Intent.ACTION_SEND).apply {
                type = payload.mimeType.ifBlank { "application/json" }
                putExtra(Intent.EXTRA_STREAM, contentUri)
                putExtra(Intent.EXTRA_SUBJECT, payload.fileName)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(Intent.createChooser(shareIntent, "Export ArborCert Backup"))
        }.onFailure {
            Toast.makeText(this, "Could not export backup file.", Toast.LENGTH_SHORT).show()
        }
    }

    private inner class ArborCertDownloadBridge {
        @JavascriptInterface
        fun saveBase64Download(fileName: String?, mimeType: String?, base64Data: String?) {
            if (base64Data.isNullOrBlank()) return
            val bytes = runCatching { Base64.decode(base64Data, Base64.DEFAULT) }.getOrNull() ?: return
            promptSaveOrShareExport(
                ExportPayload(
                    fileName = sanitizeFileName(fileName),
                    mimeType = mimeType?.ifBlank { "application/json" } ?: "application/json",
                    bytes = bytes,
                )
            )
        }

        @JavascriptInterface
        fun saveDataUriDownload(fileName: String?, dataUri: String?) {
            if (dataUri.isNullOrBlank()) return
            handleDataUriExport(sanitizeFileName(fileName), dataUri)
        }
    }

    companion object {
        private const val ASSET_HOST = "appassets.androidplatform.net"
        private const val START_URL = "https://$ASSET_HOST/assets/index.html"
        private const val JS_BRIDGE_NAME = "ArborCertNative"
        private const val FOREST_BG_COLOR = 0xFF142F23.toInt()
        private const val PAPER_BG_COLOR = 0xFFF4F2EC.toInt()

        private const val NOOP_SW_JS = """
            self.addEventListener('install', function() { self.skipWaiting(); });
            self.addEventListener('activate', function(event) {
              event.waitUntil(
                caches.keys()
                  .then(function(keys) { return Promise.all(keys.map(function(k) { return caches.delete(k); })); })
                  .then(function() { return self.clients.claim(); })
              );
            });
        """

        // Captures <a download href="blob:..."> and data: downloads before URL.revokeObjectURL runs.
        private val BLOB_EXPORT_HOOK_JS = """
            (function() {
              if (window.__arborcertBlobHookInstalled) return;
              window.__arborcertBlobHookInstalled = true;
              var blobStore = new Map();
              var origCreate = URL.createObjectURL.bind(URL);
              var origRevoke = URL.revokeObjectURL.bind(URL);
              URL.createObjectURL = function(obj) {
                var url = origCreate(obj);
                if (obj instanceof Blob) {
                  blobStore.set(url, obj);
                  setTimeout(function() { blobStore.delete(url); }, 30000);
                }
                return url;
              };
              URL.revokeObjectURL = function(url) {
                setTimeout(function() {
                  blobStore.delete(url);
                  origRevoke(url);
                }, 5000);
              };
              function sendBlobToNative(blob, filename) {
                var reader = new FileReader();
                reader.onloadend = function() {
                  var result = String(reader.result || '');
                  var comma = result.indexOf(',');
                  var b64 = comma >= 0 ? result.slice(comma + 1) : '';
                  if (window.$JS_BRIDGE_NAME && window.$JS_BRIDGE_NAME.saveBase64Download) {
                    window.$JS_BRIDGE_NAME.saveBase64Download(
                      filename || 'arborcert-progress.json',
                      blob.type || 'application/json',
                      b64
                    );
                  }
                };
                reader.readAsDataURL(blob);
              }
              var origAnchorClick = HTMLAnchorElement.prototype.click;
              HTMLAnchorElement.prototype.click = function() {
                var href = this.getAttribute('href') || this.href || '';
                var dl = this.getAttribute('download') || this.download || '';
                if (href.indexOf('blob:') === 0 && blobStore.has(href)) {
                  sendBlobToNative(blobStore.get(href), dl || 'arborcert-progress.json');
                  return;
                }
                if (href.indexOf('data:') === 0 && dl && window.$JS_BRIDGE_NAME && window.$JS_BRIDGE_NAME.saveDataUriDownload) {
                  window.$JS_BRIDGE_NAME.saveDataUriDownload(dl, href);
                  return;
                }
                return origAnchorClick.apply(this, arguments);
              };
              document.addEventListener('click', function(e) {
                var el = e.target && e.target.closest ? e.target.closest('a[download]') : null;
                if (!el) return;
                var href = el.getAttribute('href') || el.href || '';
                var dl = el.getAttribute('download') || el.download || 'arborcert-progress.json';
                if (href.indexOf('blob:') === 0 && blobStore.has(href)) {
                  e.preventDefault();
                  sendBlobToNative(blobStore.get(href), dl);
                } else if (href.indexOf('data:') === 0 && window.$JS_BRIDGE_NAME && window.$JS_BRIDGE_NAME.saveDataUriDownload) {
                  e.preventDefault();
                  window.$JS_BRIDGE_NAME.saveDataUriDownload(dl, href);
                }
              }, true);
            })();
        """.trimIndent()

        /**
         * Permits cleartext HTTP strictly for loopback, RFC 1918 LAN, mDNS/Tailscale domains,
         * and Crook Tether / Tailscale CGNAT (100.64.0.0/10) local AI inference servers.
         */
        internal fun isLocalOrTetherHost(rawHost: String?): Boolean {
            val host = rawHost?.trim()?.lowercase()?.removePrefix("[")?.removeSuffix("]").orEmpty()
            if (host.isEmpty()) return false
            if (host == "localhost" || host == "::1" || host == "0:0:0:0:0:0:0:1") return true
            if (host.endsWith(".local") || host.endsWith(".lan") || host.endsWith(".home.arpa") || host.endsWith(".ts.net")) {
                return true
            }
            if (host.startsWith("fd") || host.startsWith("fe80:")) return true

            val parts = host.split('.')
            if (parts.size == 4 && parts.all { it.toIntOrNull() in 0..255 }) {
                val a = parts[0].toInt()
                val b = parts[1].toInt()
                return when {
                    a == 127 -> true // 127.0.0.0/8 loopback
                    a == 10 -> true // 10.0.0.0/8 RFC 1918 + Android 10.0.2.2
                    a == 172 && b in 16..31 -> true // 172.16.0.0/12 RFC 1918
                    a == 192 && b == 168 -> true // 192.168.0.0/16 RFC 1918 LAN
                    a == 100 && b in 64..127 -> true // 100.64.0.0/10 Tailscale / Crook Tether CGNAT
                    else -> false
                }
            }
            return false
        }
    }
}

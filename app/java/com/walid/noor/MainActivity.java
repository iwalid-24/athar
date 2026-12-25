package com.walid.noor;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.AssetFileDescriptor;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.Vibrator;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends Activity {

    private static final String DARK_BG = "#000000";
    private static final String LIGHT_BG = "#FBF8F1";
    private static final String CHANNEL_ID = "athar";
    private static final int REQ_LOCATION = 11;
    private static final int REQ_NOTIFY = 12;
    /* v3.12.48: a custom adhan picked from the phone's own storage */
    private static final int REQ_ADHAN_PICK = 21;
    private static final String CUSTOM_ADHAN_FILE = "adhan_custom";

    private WebView web;
    private boolean readerFullscreen;
    /* v3.12.29: a wird reminder opens the app on the wird itself */
    private String pendingGo;
    private MediaPlayer adhan;
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;

    /* v3.12.6: qibla. The heading comes from the device's own sensors: the
       rotation vector when the phone has one, otherwise accelerometer +
       magnetometer. Values are pushed to the page through window.__qibla. */
    private SensorManager sensors;
    private Sensor sensorRot, sensorAcc, sensorMag;
    private final float[] rotM = new float[9];
    private final float[] grav = new float[3];
    private final float[] geo = new float[3];
    private boolean haveGrav, haveGeo;
    private int rotAcc = -1;
    private int magAcc = -1;
    private boolean qiblaWanted, qiblaListening;
    private long qiblaLastPush;
    private float qiblaSmooth = -1f;
    private String qiblaSrc = "";

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setBackgroundDrawableResource(R.color.app_bg_dark);
        applySystemBars(true);

        /* v3.12.40: presses on the media notification come back here and into
           the page, which is where the audio actually lives */
        PlayerService.setSink(new PlayerService.Sink() {
            @Override
            public void onCommand(final String cmd) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (web == null) return;
                        try {
                            web.evaluateJavascript(
                                    "window.__mediaCmd && window.__mediaCmd('" + cmd + "')", null);
                        } catch (Throwable ignored) {
                        }
                    }
                });
            }
        });

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setGeolocationEnabled(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setBackgroundColor(Color.parseColor(DARK_BG));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        // v3.12.3: no web-page long-press. Swallowing the long click stops the
        // selection action mode; copying still happens through the app's buttons.
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(new View.OnLongClickListener() {
            @Override
            public boolean onLongClick(View v) {
                return true;
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) {
                if (pendingGo == null) return;
                String go = pendingGo;
                pendingGo = null;
                try {
                    v.evaluateJavascript("location.hash='" + goHash(go) + "'", null);
                } catch (Throwable ignored) {
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                return openExternally(Uri.parse(url));
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return openExternally(request.getUrl());
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (hasPermission(Manifest.permission.ACCESS_COARSE_LOCATION)) {
                    callback.invoke(origin, true, false);
                } else {
                    geoCallback = callback;
                    geoOrigin = origin;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        requestPermissions(new String[]{
                                Manifest.permission.ACCESS_COARSE_LOCATION,
                                Manifest.permission.ACCESS_FINE_LOCATION}, REQ_LOCATION);
                    } else {
                        callback.invoke(origin, true, false);
                    }
                }
            }
        });

        web.addJavascriptInterface(new Bridge(), "Native");
        setContentView(web);
        pendingGo = getIntent() == null ? null : getIntent().getStringExtra("go");
        web.loadUrl("file:///android_asset/index.html");
        checkForUpdate(false);
    }

    /* v3.12.46: a notification tap says where to land. The wird reminder has
       always opened the wird; the end-of-day checklist reminder opens the day. */
    private static String goHash(String go) {
        if (go == null || go.length() == 0) return "#/home";
        if ("day".equals(go)) return "#/day";
        if ("wird".equals(go)) return "#/quran/wird";
        return "#/quran/" + go;
    }

    /* v3.12.48: the picked adhan is copied into the app's folder, then the page
       is told the file's name so it can show it without a reload. */
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQ_ADHAN_PICK) return;
        if (resultCode != RESULT_OK || data == null || data.getData() == null) return;
        try {
            Uri uri = data.getData();
            String display = "أذان مخصص";
            try {
                android.database.Cursor c = getContentResolver().query(uri, null, null, null, null);
                if (c != null) {
                    int idx = c.getColumnIndex(android.provider.OpenableColumns.DISPLAY_NAME);
                    if (c.moveToFirst() && idx >= 0) {
                        String n = c.getString(idx);
                        if (n != null && n.length() > 0) display = n;
                    }
                    c.close();
                }
            } catch (Throwable ignored) {
            }
            java.io.File out = new java.io.File(getFilesDir(), CUSTOM_ADHAN_FILE);
            java.io.InputStream in = getContentResolver().openInputStream(uri);
            if (in == null) throw new Exception("no stream");
            java.io.FileOutputStream fos = new java.io.FileOutputStream(out);
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) fos.write(buf, 0, n);
            fos.close();
            in.close();
            if (out.length() < 1024) throw new Exception("too small");

            getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE).edit()
                    .putString("customAdhanPath", out.getAbsolutePath())
                    .putString("customAdhanName", display)
                    .putString("adhanKey", "custom")
                    .apply();
            final String fname = display;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        web.evaluateJavascript("window.__adhanCustomPicked && window.__adhanCustomPicked("
                                + org.json.JSONObject.quote(fname) + ")", null);
                    } catch (Throwable ignored) {
                    }
                }
            });
            PrayerAlarms.reschedule(this);
        } catch (Throwable t) {
            toastNow("تعذّر قراءة الملف");
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        try {
            setIntent(intent);
            String go = intent == null ? null : intent.getStringExtra("go");
            if (go != null && web != null) {
                web.evaluateJavascript("location.hash='" + goHash(go) + "'", null);
            }
        } catch (Throwable ignored) {
        }
    }

    /* -------------------------------------------------- v3.12.14 update notice
       One GET to the public release API, at most every half hour, on a background
       thread. Nothing about the user leaves the device. Offline, slow or failing
       checks stay completely silent. */
    private static final String UPDATE_API =
            "https://api.github.com/repos/iwalid-24/athar/releases/latest";
    private static final String UPDATE_LIST_API =
            "https://api.github.com/repos/iwalid-24/athar/releases?per_page=1";
    private static final long UPDATE_FLOOR_MS = 30L * 60L * 1000L;

    private String appVersionName() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Exception e) {
            return "";
        }
    }

    private static int[] verParts(String v) {
        int[] out = new int[]{0, 0, 0};
        if (v == null) return out;
        String s = v.trim();
        if (s.startsWith("v") || s.startsWith("V")) s = s.substring(1);
        int cut = s.indexOf('-');
        if (cut > 0) s = s.substring(0, cut);
        String[] p = s.split("\\.");
        for (int i = 0; i < 3 && i < p.length; i++) {
            try {
                out[i] = Integer.parseInt(p[i].replaceAll("[^0-9]", ""));
            } catch (Exception e) {
                out[i] = 0;
            }
        }
        return out;
    }

    private static boolean isNewer(String latest, String installed) {
        int[] a = verParts(latest), b = verParts(installed);
        for (int i = 0; i < 3; i++) {
            if (a[i] != b[i]) return a[i] > b[i];
        }
        return false;
    }

    private void emitUpdate(final JSONObject info) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    web.evaluateJavascript("window.__atharUpdate && window.__atharUpdate("
                            + info.toString() + ")", null);
                } catch (Exception ignored) {
                }
            }
        });
    }

    private void emitCheckDone(final String installed, final boolean manual,
                              final String tag, final String error) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    JSONObject o = new JSONObject();
                    o.put("installed", installed);
                    o.put("manual", manual);
                    if (tag != null) o.put("latest", tag);
                    if (error != null) o.put("error", error);
                    web.evaluateJavascript("window.__atharNoUpdate && window.__atharNoUpdate("
                            + o.toString() + ")", null);
                } catch (Exception ignored) {
                }
            }
        });
    }

    /* v3.12.22: fetch the release without any cache in the way, and fall back to the
       releases list (cached separately by GitHub) if the latest endpoint is stale or
       refuses. Returns null only when neither answered. */
    private JSONObject fetchRelease() {
        String[] urls = new String[]{UPDATE_API, UPDATE_LIST_API};
        for (int i = 0; i < urls.length; i++) {
            HttpURLConnection c = null;
            try {
                String u = urls[i] + (urls[i].indexOf('?') >= 0 ? "&" : "?")
                        + "t=" + System.currentTimeMillis();
                c = (HttpURLConnection) new URL(u).openConnection();
                c.setConnectTimeout(8000);
                c.setReadTimeout(8000);
                c.setUseCaches(false);
                c.setRequestProperty("Cache-Control", "no-cache, no-store");
                c.setRequestProperty("Pragma", "no-cache");
                c.setRequestProperty("Accept", "application/vnd.github+json");
                c.setRequestProperty("User-Agent", "Athar-Android");
                if (c.getResponseCode() != 200) continue;
                StringBuilder sb = new StringBuilder();
                BufferedReader r = new BufferedReader(
                        new InputStreamReader(c.getInputStream(), "UTF-8"));
                String line;
                while ((line = r.readLine()) != null) sb.append(line);
                r.close();
                String body = sb.toString().trim();
                if (body.startsWith("[")) {
                    JSONArray arr = new JSONArray(body);
                    if (arr.length() > 0) return arr.getJSONObject(0);
                } else if (body.length() > 1) {
                    return new JSONObject(body);
                }
            } catch (Exception ignored) {
            } finally {
                if (c != null) c.disconnect();
            }
        }
        return null;
    }

    private void checkForUpdate(final boolean manual) {
        final String installed = appVersionName();
        final SharedPreferences sp = getSharedPreferences("athar.update", MODE_PRIVATE);
        String cachedLatest = sp.getString("latest", null);
        if (!manual && cachedLatest != null && isNewer(cachedLatest, installed)) {
            try {
                JSONObject o = new JSONObject();
                o.put("latest", cachedLatest);
                o.put("url", sp.getString("url", ""));
                o.put("apk", sp.getString("apk", ""));
                o.put("installed", installed);
                o.put("manual", false);
                emitUpdate(o);
            } catch (Exception ignored) {
            }
        }
        if (!manual && System.currentTimeMillis() - sp.getLong("lastCheck", 0) < UPDATE_FLOOR_MS) {
            return;
        }
        new Thread(new Runnable() {
            @Override
            public void run() {
                JSONObject o = fetchRelease();
                if (o == null) {
                    if (manual) emitCheckDone(installed, true, null, "network");
                    return;
                }
                try {
                    String tag = o.optString("tag_name", "");
                    String url = o.optString("html_url", "");
                    String apk = url;
                    JSONArray assets = o.optJSONArray("assets");
                    if (assets != null && assets.length() > 0) {
                        apk = assets.getJSONObject(0).optString("browser_download_url", url);
                    }
                    if (tag.length() == 0) {
                        if (manual) emitCheckDone(installed, true, null, "empty");
                        return;
                    }
                    sp.edit().putLong("lastCheck", System.currentTimeMillis())
                            .putString("latest", tag).putString("url", url)
                            .putString("apk", apk).apply();
                    if (isNewer(tag, installed)) {
                        JSONObject out = new JSONObject();
                        out.put("latest", tag);
                        out.put("url", url);
                        out.put("apk", apk);
                        out.put("installed", installed);
                        out.put("manual", manual);
                        emitUpdate(out);
                    } else if (manual) {
                        emitCheckDone(installed, true, tag, null);
                    }
                } catch (Exception e) {
                    if (manual) emitCheckDone(installed, true, null, "parse");
                }
            }
        }).start();
    }

    private boolean hasPermission(String perm) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
        return checkSelfPermission(perm) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == REQ_LOCATION && geoCallback != null) {
            boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
            geoCallback.invoke(geoOrigin, granted, false);
            geoCallback = null;
            geoOrigin = null;
        }
    
        /* v3.12.34: tell the page the answer straight away, so a switch that
           depends on the permission turns on the moment it is granted */
        notifyPermChanged();
    }

    /* v3.12.35: one place that tells the page to re-read the permissions.
       Called when Android answers a request, when the app comes back from the
       system screens (exact alarms, battery), and when the window regains
       focus — so the tick appears at once instead of after a poll. */
    private void notifyPermChanged() {
        if (web == null) return;
        try {
            web.post(new Runnable() {
                @Override
                public void run() {
                    try {
                        web.evaluateJavascript("window.__permChanged && window.__permChanged();", null);
                    } catch (Throwable ignored) {
                    }
                }
            });
        } catch (Throwable ignored) {
        }
    }

    private boolean openExternally(Uri uri) {
        String scheme = uri.getScheme();
        if (scheme == null) return false;
        if (scheme.equals("file")) return false;
        if (scheme.equals("http") || scheme.equals("https") || scheme.equals("mailto")
                || scheme.equals("tel") || scheme.equals("whatsapp")) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, uri);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
            } catch (Exception ignored) {
            }
            return true;
        }
        return true;
    }

    private void applySystemBars(final boolean dark) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                Window w = getWindow();
                int color = Color.parseColor(dark ? DARK_BG : LIGHT_BG);
                w.setStatusBarColor(color);
                w.setNavigationBarColor(color);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    View decor = w.getDecorView();
                    int flags = decor.getSystemUiVisibility();
                    if (dark) {
                        flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                    } else {
                        flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                    }
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        if (dark) {
                            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                        } else {
                            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                        }
                    }
                    decor.setSystemUiVisibility(flags);
                }
                if (web != null) web.setBackgroundColor(color);
                w.setBackgroundDrawableResource(dark ? R.color.app_bg_dark : R.color.app_bg_light);
            }
        });
    }

    private void applyReaderFullscreen() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController controller = window.getInsetsController();
            if (controller != null) {
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                if (readerFullscreen) controller.hide(WindowInsets.Type.systemBars());
                else controller.show(WindowInsets.Type.systemBars());
                return;
            }
        }
        View decor = window.getDecorView();
        int mask = View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY;
        int current = decor.getSystemUiVisibility();
        decor.setSystemUiVisibility(readerFullscreen ? current | mask : current & ~mask);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus && readerFullscreen) applyReaderFullscreen();
        if (hasFocus) notifyPermChanged();
    }

    /* ---------------------------------------------------------- v3.12.6 qibla */

    private void lowPass(float[] in, float[] out) {
        for (int i = 0; i < 3 && i < in.length; i++) out[i] = out[i] + 0.20f * (in[i] - out[i]);
    }

    private final SensorEventListener qiblaListener = new SensorEventListener() {
        @Override
        public void onSensorChanged(SensorEvent e) {
            if (!qiblaListening) return;
            int type = e.sensor.getType();
            if (type == Sensor.TYPE_ROTATION_VECTOR) {
                try {
                    SensorManager.getRotationMatrixFromVector(rotM, e.values);
                } catch (Exception ex) {
                    return;
                }
            } else if (type == Sensor.TYPE_ACCELEROMETER) {
                lowPass(e.values, grav);
                haveGrav = true;
                if (!haveGeo) return;
                if (!SensorManager.getRotationMatrix(rotM, null, grav, geo)) return;
            } else if (type == Sensor.TYPE_MAGNETIC_FIELD) {
                lowPass(e.values, geo);
                haveGeo = true;
                if (!haveGrav) return;
                if (!SensorManager.getRotationMatrix(rotM, null, grav, geo)) return;
            } else {
                return;
            }
            pushQibla();
        }

        @Override
        public void onAccuracyChanged(Sensor sensor, int accuracy) {
            // accuracy is per sensor; the compass is only as good as the magnetometer
            if (sensor.getType() == Sensor.TYPE_ROTATION_VECTOR) rotAcc = accuracy;
            else if (sensor.getType() == Sensor.TYPE_MAGNETIC_FIELD) magAcc = accuracy;
        }
    };

    private void pushQibla() {
        // Heading of the phone's top edge when it lies flat, and of the axis
        // pointing away from the screen when it is held up; blended by pitch so
        // the needle stays meaningful in both grips.
        double azTop = Math.atan2(rotM[1], rotM[4]);
        double azBack = Math.atan2(-rotM[2], -rotM[5]);
        double pitch = Math.asin(Math.max(-1.0, Math.min(1.0, -rotM[7])));
        double w = Math.max(0.0, Math.min(1.0, -pitch / (Math.PI / 4.0)));
        double vx = (1 - w) * Math.sin(azTop) + w * Math.sin(azBack);
        double vy = (1 - w) * Math.cos(azTop) + w * Math.cos(azBack);
        float h = (float) Math.toDegrees(Math.atan2(vx, vy));
        if (h < 0) h += 360f;
        if (qiblaSmooth < 0) {
            qiblaSmooth = h;
        } else {
            float d = h - qiblaSmooth;
            while (d > 180f) d -= 360f;
            while (d < -180f) d += 360f;
            qiblaSmooth += d * 0.18f;
            if (qiblaSmooth < 0) qiblaSmooth += 360f;
            if (qiblaSmooth >= 360f) qiblaSmooth -= 360f;
        }
        long now = SystemClock.elapsedRealtime();
        if (now - qiblaLastPush < 70L) return;
        qiblaLastPush = now;
        String js = "window.__qibla&&window.__qibla({ok:1,has:true,h:"
                + (Math.round(qiblaSmooth * 10f) / 10f)
                + ",acc:" + ("rotation_vector".equals(qiblaSrc) ? rotAcc : magAcc)
                + ",src:\"" + qiblaSrc + "\"});";
        if (web != null) web.evaluateJavascript(js, null);
    }

    private void pushQiblaUnavailable(final String reason) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) web.evaluateJavascript(
                        "window.__qibla&&window.__qibla({ok:0,has:false,reason:\"" + reason + "\"});", null);
            }
        });
    }

    private void startQiblaSensors() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                qiblaWanted = true;
                if (qiblaListening) return;
                if (sensors == null) sensors = (SensorManager) getSystemService(SENSOR_SERVICE);
                if (sensors == null) {
                    pushQiblaUnavailable("no_sensor_service");
                    return;
                }
                if (sensorRot == null) sensorRot = sensors.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
                if (sensorAcc == null) sensorAcc = sensors.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
                if (sensorMag == null) sensorMag = sensors.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD);
                qiblaSmooth = -1f;
                if (sensorRot != null) {
                    qiblaSrc = "rotation_vector";
                    qiblaListening = sensors.registerListener(qiblaListener, sensorRot,
                            SensorManager.SENSOR_DELAY_GAME);
                    if (qiblaListening) return;
                }
                if (sensorAcc == null || sensorMag == null) {
                    qiblaListening = false;
                    qiblaSrc = "";
                    pushQiblaUnavailable("no_magnetometer");
                    return;
                }
                qiblaSrc = "accelerometer_magnetometer";
                haveGrav = false;
                haveGeo = false;
                grav[0] = grav[1] = grav[2] = 0f;
                geo[0] = geo[1] = geo[2] = 0f;
                boolean a = sensors.registerListener(qiblaListener, sensorAcc, SensorManager.SENSOR_DELAY_GAME);
                boolean b = sensors.registerListener(qiblaListener, sensorMag, SensorManager.SENSOR_DELAY_GAME);
                qiblaListening = a || b;
                if (!qiblaListening) {
                    qiblaSrc = "";
                    pushQiblaUnavailable("sensor_register_failed");
                }
            }
        });
    }

    private void unregisterQibla() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (sensors != null) sensors.unregisterListener(qiblaListener);
                qiblaListening = false;
                qiblaSmooth = -1f;
            }
        });
    }

    private void stopQiblaSensors() {
        qiblaWanted = false;
        unregisterQibla();
    }

    private void toastNow(final String msg) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show();
            }
        });
    }

    public class Bridge {

        @JavascriptInterface
        public void schedulePrayers() {
            PrayerAlarms.reschedule(MainActivity.this);
        }

        @JavascriptInterface
        public String prayerStatus() {
            try {
                org.json.JSONObject o = new org.json.JSONObject();
                boolean exact = true;
                if (Build.VERSION.SDK_INT >= 31) {
                    AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                    exact = am != null && am.canScheduleExactAlarms();
                }
                PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
                boolean battery = Build.VERSION.SDK_INT < 23 || (pm != null && pm.isIgnoringBatteryOptimizations(getPackageName()));
                o.put("exact", exact);
                o.put("battery", battery);
                o.put("notif", hasPermission(Manifest.permission.POST_NOTIFICATIONS) || Build.VERSION.SDK_INT < 33);
                return o.toString();
            } catch (Throwable t) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void requestBackground() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (Build.VERSION.SDK_INT >= 23) {
                            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
                            if (pm != null && !pm.isIgnoringBatteryOptimizations(getPackageName())) {
                                Intent i = new Intent(android.provider.Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                                i.setData(Uri.parse("package:" + getPackageName()));
                                startActivity(i);
                            }
                        }
                    } catch (Throwable ignored) {
                    }
                    try {
                        if (Build.VERSION.SDK_INT >= 31) {
                            AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                            if (am != null && !am.canScheduleExactAlarms()) {
                                Intent i = new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
                                i.setData(Uri.parse("package:" + getPackageName()));
                                startActivity(i);
                            }
                        }
                    } catch (Throwable ignored) {
                    }
                    if (Build.VERSION.SDK_INT >= 33 && !hasPermission(Manifest.permission.POST_NOTIFICATIONS)) {
                        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFY);
                    }
                }
            });
        }

        @JavascriptInterface
        public String appVersion() {
            return appVersionName();
        }

        @JavascriptInterface
        public void checkUpdate() {
            checkForUpdate(true);
        }

        @JavascriptInterface
        public void checkUpdateAuto() {
            checkForUpdate(false);
        }

        @JavascriptInterface
        public void setTheme(final boolean dark) {
            applySystemBars(dark);
        }

        @JavascriptInterface
        public void setReaderFullscreen(final boolean enabled) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    readerFullscreen = enabled;
                    applyReaderFullscreen();
                }
            });
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (v != null && v.hasVibrator()) v.vibrate(ms);
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void toast(String msg) {
            toastNow(msg);
        }

        @JavascriptInterface
        public void playAdhan(String key) {
            // foreground service first: keeps playing through volume keys, pause, rotation
            try {
                AdhanService.start(MainActivity.this, key);
                return;
            } catch (Throwable ignored) {
            }
            playAdhanInline(key);
        }

        private void playAdhanInline(String key) {
            stopAdhanInternal();
            String name = "audio/adhan_" + key + ".mp3";
            try {
                adhan = new MediaPlayer();
                adhan.setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build());
                /* v3.12.48: "custom" is a file the user picked, kept in app storage */
                if ("custom".equals(key)) {
                    String path = getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE)
                            .getString("customAdhanPath", "");
                    java.io.File f = new java.io.File(path);
                    if (path.length() == 0 || !f.exists()) throw new Exception("no custom adhan");
                    adhan.setDataSource(path);
                } else {
                    AssetFileDescriptor afd = getAssets().openFd(name);
                    adhan.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
                    afd.close();
                }
                adhan.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                    @Override
                    public void onCompletion(MediaPlayer mp) {
                        stopAdhanInternal();
                    }
                });
                adhan.prepare();
                adhan.start();
            } catch (Exception e) {
                stopAdhanInternal();
                toastNow("تعذّر تشغيل الأذان");
            }
        }

        /* v3.12.48: pick an adhan file from the phone. The copy lives in the
           app's own folder, so it survives the picker's temporary grant and is
           still there after a restart. */
        @JavascriptInterface
        public void pickAdhan() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                        i.addCategory(Intent.CATEGORY_OPENABLE);
                        i.setType("audio/*");
                        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivityForResult(i, REQ_ADHAN_PICK);
                    } catch (Throwable t) {
                        try {
                            Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                            i.addCategory(Intent.CATEGORY_OPENABLE);
                            i.setType("audio/*");
                            startActivityForResult(i, REQ_ADHAN_PICK);
                        } catch (Throwable ignored) {
                        }
                    }
                }
            });
        }

        @JavascriptInterface
        public String adhanCustomName() {
            return getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE)
                    .getString("customAdhanName", "");
        }

        @JavascriptInterface
        public void clearAdhanCustom() {
            try {
                SharedPreferences sp = getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE);
                String path = sp.getString("customAdhanPath", "");
                if (path.length() > 0) {
                    java.io.File f = new java.io.File(path);
                    if (f.exists()) f.delete();
                }
                sp.edit().remove("customAdhanPath").remove("customAdhanName").apply();
                PrayerAlarms.reschedule(MainActivity.this);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void stopAdhan() {
            try {
                AdhanService.stop(MainActivity.this);
            } catch (Throwable ignored) {
            }
            stopAdhanInternal();
        }

        @JavascriptInterface
        public void notify(String title, String body) {
            showNotification(title, body);
        }

        @JavascriptInterface
        public void requestNotifications() {
            if (Build.VERSION.SDK_INT >= 33 && !hasPermission("android.permission.POST_NOTIFICATIONS")) {
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_NOTIFY);
            }
        }

        /* v3.12.40: the recitation in the notification shade and on the lock
           screen. The page keeps the sound; this side owns the media session,
           the notification and the transport buttons, and hands every press
           back to the page. */
        @JavascriptInterface
        public void mediaState(final String title, final String sub, final boolean playing,
                               final long posMs, final long durMs, final int surahNo,
                               final String meta) {
            try {
                PlayerService.push(MainActivity.this, title, sub, playing, posMs, durMs, surahNo, meta);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void mediaStop() {
            try {
                PlayerService.stopPlayer(MainActivity.this);
            } catch (Throwable ignored) {
            }
        }

        /* v3.12.30: offline recitations — the page asks, this side downloads and
           answers where each surah lives on disk. */
        @JavascriptInterface
        public String recFiles(String rid) {
            return RecDownloader.files(MainActivity.this, rid);
        }

        @JavascriptInterface
        public long recBytes(String rid) {
            return RecDownloader.bytes(MainActivity.this, rid);
        }

        @JavascriptInterface
        public boolean recRunning() {
            return RecDownloader.running();
        }

        @JavascriptInterface
        public String recStatus() {
            return RecDownloader.status();
        }

        @JavascriptInterface
        public String recPath(String rid, int surah) {
            return RecDownloader.path(MainActivity.this, rid, surah);
        }

        @JavascriptInterface
        public void recStart(String rid, String server, String csv) {
            try {
                if (csv == null || csv.length() == 0) return;
                String[] parts = csv.split(",");
                int[] list = new int[parts.length];
                int n = 0;
                for (String part : parts) {
                    try {
                        int v = Integer.parseInt(part.trim());
                        if (v >= 1 && v <= 114) list[n++] = v;
                    } catch (Throwable ignored) {
                    }
                }
                if (n == 0) return;
                int[] out = new int[n];
                System.arraycopy(list, 0, out, 0, n);
                RecDownloader.start(MainActivity.this, rid, server, out);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public String recState(String rid) {
            return RecDownloader.state(MainActivity.this, rid);
        }

        @JavascriptInterface
        public void recStop() {
            try {
                RecDownloader.stop();
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void recDelete(String rid, int surah) {
            RecDownloader.delete(MainActivity.this, rid, surah);
        }

        @JavascriptInterface
        public void recDeleteAll(String rid) {
            RecDownloader.deleteAll(MainActivity.this, rid);
        }

        /* v3.12.29: the wird page owns the settings; this hands them to the
           receiver that arms the daily reminder. */
        @JavascriptInterface
        public void wirdReminder(final boolean on, final int hour, final int minute,
                                 final boolean doneToday, final int targetMin) {
            try {
                WirdAlarms.configure(MainActivity.this, on, hour, minute, doneToday, targetMin);
            } catch (Throwable ignored) {
            }
        }

        /* v3.12.46: the day tab owns the checklist; this hands the open items to
           the receiver that arms the end-of-day reminder. */
        @JavascriptInterface
        public void checklistReminder(final boolean on, final int hour, final int minute,
                                      final String date, final String remaining, final String all,
                                      final String count) {
            try {
                ChecklistAlarms.configure(MainActivity.this, on, hour, minute, date, remaining, all, count);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void startQibla() {
            startQiblaSensors();
        }
        @JavascriptInterface
        public void stopQibla() {
            stopQiblaSensors();
        }

        @JavascriptInterface
        public void saveWidgetConfig(String json) {
            try {
                org.json.JSONObject o = new org.json.JSONObject(json);
                android.content.SharedPreferences sp =
                        getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE);
                android.content.SharedPreferences.Editor e = sp.edit();
                e.putString("city", o.optString("city", "الإسكندرية"));
                e.putString("lat", String.valueOf(o.optDouble("lat", 31.2001)));
                e.putString("lng", String.valueOf(o.optDouble("lng", 29.9187)));
                e.putString("tz", o.optString("tz", "Africa/Cairo"));
                e.putString("method", o.optString("method", "egypt"));
                e.putInt("alpha", o.optInt("alpha", 0));
                e.putBoolean("hanafi", o.optBoolean("hanafi", false));
                e.putString("hijri", o.optString("hijri", ""));
                e.putString("clock", o.optString("clock", "12"));
                e.putString("digits", o.optString("digits", "ar"));
                e.putString("widgetDigits", o.optString("widgetDigits", "ar"));
                e.putString("lang", o.optString("lang", "ar"));
                e.putBoolean("adhanOn", o.optBoolean("adhanOn", true));
                e.putBoolean("notifOn", o.optBoolean("notifOn", true));
                e.putString("adhanKey", o.optString("adhanKey", "makkah"));
                e.putString("adhanOff", o.optString("adhanOff", ""));
                e.putBoolean("remindMorning", o.optBoolean("remindMorning", false));
                e.putBoolean("remindEvening", o.optBoolean("remindEvening", false));
                e.apply();
                PrayerWidget.updateAll(MainActivity.this);
                PrayerAlarms.reschedule(MainActivity.this);
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public boolean copyText(String text) {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm == null) return false;
                cm.setPrimaryClip(ClipData.newPlainText("Athar", text));
                return true;
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public void shareText(String text, String url) {
            try {
                StringBuilder sb = new StringBuilder(text == null ? "" : text);
                if (url != null && url.length() > 0) sb.append("\n").append(url);
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("text/plain");
                send.putExtra(Intent.EXTRA_SUBJECT, "أثر | Athar");
                send.putExtra(Intent.EXTRA_TEXT, sb.toString());
                Intent chooser = Intent.createChooser(send, "مشاركة التطبيق");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(chooser);
            } catch (Exception e) {
                try { toastNow("تعذّرت المشاركة"); } catch (Throwable ignored) {}
            }
        }

        @JavascriptInterface
        public void shareImage(String dataUrl, String filename) {
            try {
                String b64 = dataUrl;
                int comma = b64.indexOf(',');
                if (comma > 0) b64 = b64.substring(comma + 1);
                byte[] data = Base64.decode(b64, Base64.DEFAULT);
                File dir = new File(getCacheDir(), "share");
                if (!dir.exists() && !dir.mkdirs()) throw new Exception("no dir");
                File f = new File(dir, filename == null ? "athar-ayah.png" : filename);
                FileOutputStream out = new FileOutputStream(f);
                out.write(data);
                out.close();
                Uri uri = Uri.parse("content://" + ShareProvider.AUTHORITY + "/" + f.getName());
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("image/png");
                send.putExtra(Intent.EXTRA_STREAM, uri);
                send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent chooser = Intent.createChooser(send, "مشاركة الآية");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(chooser);
            } catch (Exception e) {
                toastNow("تعذّر إنشاء الصورة");
            }
        }
    }

    private void stopAdhanInternal() {
        if (adhan != null) {
            try {
                if (adhan.isPlaying()) adhan.stop();
            } catch (Exception ignored) {
            }
            try {
                adhan.release();
            } catch (Exception ignored) {
            }
            adhan = null;
        }
    }

    private void showNotification(String title, String body) {
        try {
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CHANNEL_ID, "Athar",
                        NotificationManager.IMPORTANCE_DEFAULT);
                ch.setDescription("Adhan and azkar reminders");
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(this, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
            int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getActivity(this, 0, open, flags);
            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(this, CHANNEL_ID)
                    : new Notification.Builder(this);
            b.setContentTitle(title == null ? "أثر | Athar" : title)
                    .setContentText(body == null ? "" : body)
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setAutoCancel(true)
                    .setContentIntent(pi);
            nm.notify((int) (System.currentTimeMillis() % 100000), b.build());
        } catch (Exception e) {
            toastNow(body == null ? "" : body);
        }
    }

    private long fallbackBackAt = -1L;

    private void confirmFallbackBack() {
        long now = android.os.SystemClock.elapsedRealtime();
        if (fallbackBackAt >= 0 && now - fallbackBackAt < 2500L) {
            fallbackBackAt = -1L;
            finish();
            return;
        }
        fallbackBackAt = now;
        boolean arabic = "ar".equals(java.util.Locale.getDefault().getLanguage());
        toastNow(arabic ? "اضغط رجوع مرة تانية للخروج" : "Press Back again to exit");
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            confirmFallbackBack();
            return;
        }
        web.evaluateJavascript("(function(){try{return window.__back ? window.__back() : null}catch(e){return null}})()",
                new android.webkit.ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (isFinishing()) return;
                        if ("false".equals(value)) {
                            finish();
                        } else if ("true".equals(value)) {
                            fallbackBackAt = -1L;
                        } else {
                            confirmFallbackBack();
                        }
                    }
                });
    }

    @Override
    protected void onPause() {
        super.onPause();
        fallbackBackAt = -1L;
        unregisterQibla();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        try { PrayerAlarms.reschedule(this); } catch (Throwable ignored) {}
        if (web != null) web.onResume();
        notifyPermChanged();
        if (qiblaWanted) startQiblaSensors();
    }

    @Override
    protected void onDestroy() {
        stopAdhanInternal();
        PlayerService.setSink(null);
        super.onDestroy();
    }
}

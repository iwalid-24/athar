package com.walid.noor;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.IBinder;

import java.util.HashMap;

/**
 * v3.12.40 — the recitation shows up where music does.
 *
 * The page still owns the audio (it streams or plays the downloaded file), so
 * this service is the bridge Android expects for a media app: it holds a
 * MediaSession with the surah and the reciter, draws a MediaStyle notification
 * with previous, play/pause and next, and forwards those presses back into the
 * page. Running as a foreground service of type mediaPlayback keeps the process
 * alive while it plays, which is what lets the sound continue with the screen
 * off or the app in the background.
 */
public class PlayerService extends Service {

    public static final String ACTION_STATE = "com.walid.noor.PLAYER_STATE";
    public static final String ACTION_STOP = "com.walid.noor.PLAYER_STOP";
    public static final String ACTION_CMD = "com.walid.noor.PLAYER_CMD";

    public static final String EXTRA_TITLE = "title";
    public static final String EXTRA_SUB = "sub";
    public static final String EXTRA_PLAYING = "playing";
    public static final String EXTRA_POS = "pos";
    public static final String EXTRA_DUR = "dur";
    public static final String EXTRA_CMD = "cmd";
    public static final String EXTRA_NO = "no";
    public static final String EXTRA_META = "meta";

    private static final String CHANNEL_ID = "athar_player";
    private static final int NOTIF_ID = 7423;
    private static final int GOLD = Color.rgb(217, 178, 76);

    /** where the presses go: the activity, which hands them to the page */
    public interface Sink {
        void onCommand(String cmd);
    }

    private static Sink sink;

    private MediaSession session;
    private String title = "";
    private String sub = "";
    private String meta = "";
    private int surahNo = 0;
    private boolean playing = false;
    private long pos = 0;
    private long dur = 0;

    /* v3.12.41: one small piece of artwork per surah, drawn here and kept, so
       the shade and the lock screen show which surah is playing instead of a
       blank square. Black card, gold ring, the surah number in gold. */
    private static final HashMap<Integer, Bitmap> ART = new HashMap<Integer, Bitmap>();

    private static String arabicDigits(int n) {
        String s = String.valueOf(n);
        StringBuilder b = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            b.append(ch >= '0' && ch <= '9' ? (char) ('\u0660' + (ch - '0')) : ch);
        }
        return b.toString();
    }

    private Bitmap artFor(int n) {
        if (n <= 0) n = 0;
        Bitmap cached = ART.get(n);
        if (cached != null) return cached;
        int size = 320;
        Bitmap bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        c.drawColor(Color.BLACK);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(6f);
        p.setColor(0x66D9B24C);
        c.drawCircle(size / 2f, size / 2f, size * 0.41f, p);
        p.setStrokeWidth(1.5f);
        p.setColor(0x2AD9B24C);
        c.drawCircle(size / 2f, size / 2f, size * 0.345f, p);
        if (n > 0) {
            p.setStyle(Paint.Style.FILL);
            p.setColor(0xFFD9B24C);
            p.setTextAlign(Paint.Align.CENTER);
            Typeface tf = null;
            try {
                tf = Typeface.createFromAsset(getAssets(), "fonts/Amiri-Bold.ttf");
            } catch (Throwable ignored) {
            }
            p.setTypeface(tf != null ? tf : Typeface.create(Typeface.SERIF, Typeface.BOLD));
            p.setTextSize(size * 0.34f);
            Paint.FontMetrics fm = p.getFontMetrics();
            float y = size / 2f - (fm.ascent + fm.descent) / 2f;
            c.drawText(arabicDigits(n), size / 2f, y, p);
        }
        ART.put(n, bmp);
        return bmp;
    }

    public static void setSink(Sink s) {
        sink = s;
    }

    private static void send(String cmd) {
        Sink s = sink;
        if (s != null) {
            try {
                s.onCommand(cmd);
            } catch (Throwable ignored) {
            }
        }
    }

    /** the page reports what is playing, and this keeps the shade in step */
    public static void push(Context c, String title, String sub, boolean playing, long pos, long dur,
                            int surahNo, String meta) {
        try {
            Intent i = new Intent(c, PlayerService.class)
                    .setAction(ACTION_STATE)
                    .putExtra(EXTRA_TITLE, title)
                    .putExtra(EXTRA_SUB, sub)
                    .putExtra(EXTRA_PLAYING, playing)
                    .putExtra(EXTRA_POS, pos)
                    .putExtra(EXTRA_DUR, dur)
                    .putExtra(EXTRA_NO, surahNo)
                    .putExtra(EXTRA_META, meta);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                c.startForegroundService(i);
            } else {
                c.startService(i);
            }
        } catch (Throwable ignored) {
        }
    }

    public static void stopPlayer(Context c) {
        try {
            c.startService(new Intent(c, PlayerService.class).setAction(ACTION_STOP));
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            session = new MediaSession(this, "AtharPlayer");
            session.setFlags(MediaSession.FLAG_HANDLES_MEDIA_BUTTONS
                    | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS);
            session.setCallback(new MediaSession.Callback() {
                @Override
                public void onPlay() {
                    send("play");
                }

                @Override
                public void onPause() {
                    send("pause");
                }

                @Override
                public void onSkipToNext() {
                    send("next");
                }

                @Override
                public void onSkipToPrevious() {
                    send("prev");
                }

                @Override
                public void onStop() {
                    send("pause");
                }
            });
            session.setActive(true);
        } catch (Throwable ignored) {
        }
        channel();
    }

    private void channel() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                if (nm == null) return;
                NotificationChannel ch = new NotificationChannel(CHANNEL_ID,
                        "التلاوة · Recitation", NotificationManager.IMPORTANCE_LOW);
                ch.setDescription("Player controls for the recitation");
                ch.setShowBadge(false);
                ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                nm.createNotificationChannel(ch);
            }
        } catch (Throwable ignored) {
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null) {
            return START_NOT_STICKY;
        }
        String action = intent.getAction();
        if (ACTION_STOP.equals(action)) {
            try {
                if (session != null) session.setActive(false);
            } catch (Throwable ignored) {
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                stopForeground(STOP_FOREGROUND_REMOVE);
            } else {
                stopForeground(true);
            }
            stopSelf();
            return START_NOT_STICKY;
        }
        if (ACTION_CMD.equals(action)) {
            String cmd = intent.getStringExtra(EXTRA_CMD);
            if (cmd != null) send(cmd);
            return START_STICKY;
        }
        if (ACTION_STATE.equals(action)) {
            title = safe(intent.getStringExtra(EXTRA_TITLE));
            sub = safe(intent.getStringExtra(EXTRA_SUB));
            meta = safe(intent.getStringExtra(EXTRA_META));
            surahNo = intent.getIntExtra(EXTRA_NO, 0);
            playing = intent.getBooleanExtra(EXTRA_PLAYING, false);
            pos = intent.getLongExtra(EXTRA_POS, 0L);
            dur = intent.getLongExtra(EXTRA_DUR, 0L);
            if (title.length() == 0) {
                return START_NOT_STICKY;
            }
            updateSession();
            Notification n = build();
            if (n == null) return START_NOT_STICKY;
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    startForeground(NOTIF_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
                } else {
                    startForeground(NOTIF_ID, n);
                }
            } catch (Throwable ignored) {
                try {
                    startForeground(NOTIF_ID, n);
                } catch (Throwable ignored2) {
                }
            }
            try {
                NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                if (nm != null) nm.notify(NOTIF_ID, n);
            } catch (Throwable ignored) {
            }
            return START_STICKY;
        }
        return START_NOT_STICKY;
    }

    private static String safe(String s) {
        return s == null ? "" : s;
    }

    private void updateSession() {
        try {
            if (session == null) return;
            MediaMetadata.Builder md = new MediaMetadata.Builder()
                    .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                    .putString(MediaMetadata.METADATA_KEY_ARTIST, sub)
                    .putString(MediaMetadata.METADATA_KEY_ALBUM, "أثر | Athar");
            if (dur > 0) md.putLong(MediaMetadata.METADATA_KEY_DURATION, dur);
            try {
                Bitmap art = artFor(surahNo);
                md.putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, art);
                md.putBitmap(MediaMetadata.METADATA_KEY_ART, art);
            } catch (Throwable ignored) {
            }
            session.setMetadata(md.build());
            long actions = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE
                    | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT
                    | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO
                    | PlaybackState.ACTION_STOP;
            session.setPlaybackState(new PlaybackState.Builder()
                    .setActions(actions)
                    .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                            pos < 0 ? 0 : pos, playing ? 1f : 0f)
                    .build());
        } catch (Throwable ignored) {
        }
    }

    private PendingIntent cmdIntent(String cmd, int code) {
        Intent i = new Intent(this, PlayerService.class)
                .setAction(ACTION_CMD)
                .putExtra(EXTRA_CMD, cmd);
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                : PendingIntent.FLAG_UPDATE_CURRENT;
        return PendingIntent.getService(this, code, i, flags);
    }

    private PendingIntent openIntent() {
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                : PendingIntent.FLAG_UPDATE_CURRENT;
        return PendingIntent.getActivity(this, 0, open, flags);
    }

    private Notification build() {
        try {
            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(this, CHANNEL_ID)
                    : new Notification.Builder(this);
            b.setContentTitle(title)
                    .setContentText(sub)
                    .setSubText(meta.length() > 0 ? meta : null)
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setLargeIcon(artFor(surahNo))
                    .setColor(GOLD)
                    .setContentIntent(openIntent())
                    .setOngoing(playing)
                    .setOnlyAlertOnce(true)
                    .setShowWhen(false)
                    .setVisibility(Notification.VISIBILITY_PUBLIC)
                    .addAction(new Notification.Action.Builder(
                            android.R.drawable.ic_media_previous, "السابقة", cmdIntent("prev", 11)).build())
                    .addAction(new Notification.Action.Builder(
                            playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                            playing ? "إيقاف مؤقت" : "تشغيل",
                            cmdIntent(playing ? "pause" : "play", 12)).build())
                    .addAction(new Notification.Action.Builder(
                            android.R.drawable.ic_media_next, "التالية", cmdIntent("next", 13)).build());
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                b.setColorized(true);
                Notification.MediaStyle style = new Notification.MediaStyle()
                        .setShowActionsInCompactView(0, 1, 2);
                if (session != null) style.setMediaSession(session.getSessionToken());
                b.setStyle(style);
            }
            return b.build();
        } catch (Throwable t) {
            return null;
        }
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onDestroy() {
        try {
            if (session != null) {
                session.setActive(false);
                session.release();
                session = null;
            }
        } catch (Throwable ignored) {
        }
        super.onDestroy();
    }
}

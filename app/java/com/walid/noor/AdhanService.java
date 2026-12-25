package com.walid.noor;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.IBinder;

/**
 * Plays the adhan from a foreground service, so it is not tied to the activity,
 * the WebView or a view lifecycle: the system volume panel, the activity being
 * paused or recreated, or the screen going off do not touch it.
 */
public class AdhanService extends Service implements MediaPlayer.OnCompletionListener,
        MediaPlayer.OnErrorListener, AudioManager.OnAudioFocusChangeListener {

    public static final String ACTION_PLAY = "com.walid.noor.ADHAN_PLAY";
    public static final String ACTION_STOP = "com.walid.noor.ADHAN_STOP";
    public static final String EXTRA_KEY = "key";

    private static final String CHANNEL_ID = "athar_adhan_playback";
    private static final int NOTIF_ID = 7311;

    private MediaPlayer player;
    private AudioManager audioManager;
    private AudioFocusRequest focusRequest;
    private BroadcastReceiver volumeReceiver;

    /* v3.12.17: pressing a volume key stops the adhan, as he asked. */
    private void watchVolume() {
        if (volumeReceiver != null) return;
        try {
            volumeReceiver = new BroadcastReceiver() {
                @Override
                public void onReceive(Context c, Intent i) {
                    try { stopPlayback(); stopSelf(); } catch (Throwable ignored) {}
                }
            };
            registerReceiver(volumeReceiver, new IntentFilter("android.media.VOLUME_CHANGED_ACTION"));
        } catch (Throwable ignored) {
        }
    }

    private void unwatchVolume() {
        if (volumeReceiver == null) return;
        try { unregisterReceiver(volumeReceiver); } catch (Throwable ignored) {}
        volumeReceiver = null;
    }

    public static void start(Context context, String key) {
        try {
            Intent i = new Intent(context, AdhanService.class)
                    .setAction(ACTION_PLAY)
                    .putExtra(EXTRA_KEY, key == null ? "makkah" : key);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(i);
            } else {
                context.startService(i);
            }
        } catch (Throwable ignored) {
        }
    }

    public static void stop(Context context) {
        try {
            Intent i = new Intent(context, AdhanService.class).setAction(ACTION_STOP);
            context.startService(i);
        } catch (Throwable ignored) {
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent == null ? null : intent.getAction();
        if (ACTION_STOP.equals(action)) {
            stopPlayback();
            stopSelf();
            return START_NOT_STICKY;
        }
        goForeground();
        watchVolume();
        String key = intent == null ? "makkah" : intent.getStringExtra(EXTRA_KEY);
        play(key);
        return START_NOT_STICKY;
    }

    private void goForeground() {
        try {
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (nm != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CHANNEL_ID, "الأذان",
                        NotificationManager.IMPORTANCE_LOW);
                ch.setDescription("تشغيل الأذان");
                ch.setShowBadge(false);
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(this, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
            int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getActivity(this, 0, open, piFlags);

            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(this, CHANNEL_ID)
                    : new Notification.Builder(this);
            b.setContentTitle("أثر | Athar")
                    .setContentText("الأذان يعمل الآن")
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setOngoing(true)
                    .setContentIntent(pi);
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, b.build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIF_ID, b.build());
            }
        } catch (Throwable ignored) {
        }
    }

    private void play(String key) {
        releasePlayer();
        try {
            MediaPlayer mp = new MediaPlayer();
            mp.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            /* v3.12.48: "custom" plays the file the user picked, copied into the
               app's own folder, so it works with the app closed like any built-in */
            java.io.File custom = customFile(this);
            if ("custom".equals(key) && custom != null && custom.exists() && custom.length() > 0) {
                mp.setDataSource(custom.getAbsolutePath());
            } else {
                String k = ("custom".equals(key)) ? "makkah" : key;
                AssetFileDescriptor afd = getAssets().openFd("audio/adhan_" + k + ".mp3");
                mp.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
                afd.close();
            }
            mp.setOnCompletionListener(this);
            mp.setOnErrorListener(this);
            mp.prepare();
            requestFocus();
            mp.start();
            player = mp;
        } catch (Throwable e) {
            releasePlayer();
            stopSelf();
        }
    }

    /** The picked adhan, or null when none is stored. */
    static java.io.File customFile(Context c) {
        try {
            String path = c.getSharedPreferences("athar_widget", Context.MODE_PRIVATE)
                    .getString("customAdhanPath", "");
            if (path == null || path.length() == 0) return null;
            return new java.io.File(path);
        } catch (Throwable t) {
            return null;
        }
    }

    private void requestFocus() {
        try {
            if (audioManager == null) {
                audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            }
            if (audioManager == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build();
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(attrs)
                        .setOnAudioFocusChangeListener(this)
                        .build();
                audioManager.requestAudioFocus(focusRequest);
            } else {
                audioManager.requestAudioFocus(this, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
            }
        } catch (Throwable ignored) {
        }
    }

    private void abandonFocus() {
        try {
            if (audioManager == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && focusRequest != null) {
                audioManager.abandonAudioFocusRequest(focusRequest);
            } else {
                audioManager.abandonAudioFocus(this);
            }
        } catch (Throwable ignored) {
        }
        focusRequest = null;
    }

    private void releasePlayer() {
        if (player != null) {
            try {
                if (player.isPlaying()) player.stop();
            } catch (Throwable ignored) {
            }
            try {
                player.release();
            } catch (Throwable ignored) {
            }
            player = null;
        }
    }

    private void stopPlayback() {
        releasePlayer();
        abandonFocus();
        try {
            stopForeground(true);
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onCompletion(MediaPlayer mp) {
        stopPlayback();
        stopSelf();
    }

    @Override
    public boolean onError(MediaPlayer mp, int what, int extra) {
        stopPlayback();
        stopSelf();
        return true;
    }

    @Override
    public void onAudioFocusChange(int change) {
        try {
            if (player == null) return;
            if (change == AudioManager.AUDIOFOCUS_LOSS || change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                stopPlayback();
                stopSelf();
            }
        } catch (Throwable ignored) {
        }
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onDestroy() {
        unwatchVolume();
        stopPlayback();
        super.onDestroy();
    }
}

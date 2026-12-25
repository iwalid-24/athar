package com.walid.noor;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.os.Build;

import java.util.Calendar;
import java.util.TimeZone;

/**
 * v3.12.17: the adhan and the azkar reminders run from here, not from the WebView.
 *
 * One exact alarm is armed for the next event (a prayer, or the morning/evening
 * reminder). When it fires, the event is delivered and the next one is armed
 * again, so the chain continues with the app closed, swiped away or killed.
 * A boot / app-update broadcast re-arms it, and a daily refresh alarm covers
 * timezone and DST changes.
 *
 * Prayer times are computed natively from the same PrayerCalc the widget uses,
 * with the city, method and Asr school the app last saved.
 */
public class PrayerAlarms extends BroadcastReceiver {

    public static final String ACTION_PRAYER = "com.walid.noor.PRAYER";
    public static final String ACTION_REFRESH = "com.walid.noor.PRAYER_REFRESH";
    public static final String EXTRA_KIND = "kind";

    private static final int REQ_NEXT = 9100;
    private static final int REQ_DAILY = 9101;
    private static final int REQ_SHOW = 9102;
    private static final String CHANNEL = "athar_prayer";

    private static final String[] PRAYER_KEYS = {"fajr", "dhuhr", "asr", "maghrib", "isha"};

    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            String action = intent == null ? "" : intent.getAction();
            if (Intent.ACTION_BOOT_COMPLETED.equals(action)
                    || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)
                    || "android.intent.action.QUICKBOOT_POWERON".equals(action)
                    || ACTION_REFRESH.equals(action)) {
                reschedule(context);
                /* v3.12.29: the daily midnight refresh also re-arms the wird
                   reminder, so a missed or wiped alarm cannot lose it */
                try { WirdAlarms.reschedule(context); } catch (Throwable ignored) {
                }
                try { ChecklistAlarms.reschedule(context); } catch (Throwable ignored) {
                }
                return;
            }
            if (ACTION_PRAYER.equals(action)) {
                fire(context, intent.getStringExtra(EXTRA_KIND));
                try { PrayerWidget.updateAll(context); } catch (Throwable ignored) {
                }
                reschedule(context);
            }
        } catch (Throwable ignored) {
        }
    }

    /* ------------------------------------------------------------- scheduling */

    public static void reschedule(Context context) {
        try {
            SharedPreferences sp = context.getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE);
            String tzName = sp.getString("tz", "Africa/Cairo");
            TimeZone tz = TimeZone.getTimeZone(tzName);
            double lat = num(sp.getString("lat", "31.2001"), 31.2001);
            double lng = num(sp.getString("lng", "29.9187"), 29.9187);
            String method = sp.getString("method", "egypt");
            boolean hanafi = sp.getBoolean("hanafi", false);
            boolean adhanOn = sp.getBoolean("adhanOn", true);
            boolean notifOn = sp.getBoolean("notifOn", true);
            boolean remMorning = sp.getBoolean("remindMorning", false);
            boolean remEvening = sp.getBoolean("remindEvening", false);

            long now = System.currentTimeMillis();
            String bestKind = null;
            long bestAt = Long.MAX_VALUE;

            for (int dayOffset = 0; dayOffset <= 1; dayOffset++) {
                Calendar day = Calendar.getInstance(tz);
                day.setTimeInMillis(now);
                day.add(Calendar.DAY_OF_MONTH, dayOffset);
                day.set(Calendar.HOUR_OF_DAY, 0);
                day.set(Calendar.MINUTE, 0);
                day.set(Calendar.SECOND, 0);
                day.set(Calendar.MILLISECOND, 0);
                long dayStart = day.getTimeInMillis();

                int y = day.get(Calendar.YEAR), mo = day.get(Calendar.MONTH) + 1, d = day.get(Calendar.DAY_OF_MONTH);
                double offset = tz.getOffset(dayStart) / 3600000.0;
                PrayerCalc.Times t = PrayerCalc.compute(lat, lng, offset, y, mo, d, method, hanafi);
                double[] v = {t.fajr, t.dhuhr, t.asr, t.maghrib, t.isha};

                if (adhanOn || notifOn) {
                    for (int i = 0; i < v.length; i++) {
                        /* v3.12.24: fire on the minute the app prints (floor), not on the
                           astronomical second, which read as the adhan being a minute late */
                        long at = dayStart + (long) Math.floor(v[i] * 60.0) * 60000L;
                        if (at > now + 3000L && at < bestAt) {
                            bestAt = at;
                            bestKind = PRAYER_KEYS[i];
                        }
                    }
                }
                if (notifOn && remMorning) {
                    long at = dayStart + (long) Math.floor((t.fajr + 0.5) * 60.0) * 60000L;
                    if (at > now + 3000L && at < bestAt) {
                        bestAt = at;
                        bestKind = "azkar_morning";
                    }
                }
                if (notifOn && remEvening) {
                    long at = dayStart + (long) Math.floor((t.maghrib + 0.25) * 60.0) * 60000L;
                    if (at > now + 3000L && at < bestAt) {
                        bestAt = at;
                        bestKind = "azkar_evening";
                    }
                }
            }

            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;

            int flags = Build.VERSION.SDK_INT >= 23
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;

            if (bestKind != null) {
                Intent i = new Intent(context, PrayerAlarms.class)
                        .setAction(ACTION_PRAYER)
                        .putExtra(EXTRA_KIND, bestKind);
                PendingIntent pi = PendingIntent.getBroadcast(context, REQ_NEXT, i, flags);
                setExact(context, am, bestAt, pi);
            }

            /* one refresh a day, just after midnight, so a changed timezone, a DST
               switch or a missed fire cannot leave the chain pointing at yesterday */
            Intent r = new Intent(context, PrayerAlarms.class).setAction(ACTION_REFRESH);
            PendingIntent rpi = PendingIntent.getBroadcast(context, REQ_DAILY, r, flags);
            Calendar mid = Calendar.getInstance(tz);
            mid.setTimeInMillis(now);
            mid.add(Calendar.DAY_OF_MONTH, 1);
            mid.set(Calendar.HOUR_OF_DAY, 0);
            mid.set(Calendar.MINUTE, 2);
            mid.set(Calendar.SECOND, 0);
            mid.set(Calendar.MILLISECOND, 0);
            setExact(context, am, mid.getTimeInMillis(), rpi);
        } catch (Throwable ignored) {
        }
    }

    /* v3.12.25: the adhan is a user-visible alarm, so it is armed with setAlarmClock.
       Doze never defers an alarm clock (unlike setExactAndAllowWhileIdle, which is
       limited to one fire every nine minutes while the phone is dozing) and the
       system shows it as the next alarm. Falls back down the chain only if the
       platform refuses. */
    private static void setExact(Context context, AlarmManager am, long at, PendingIntent pi) {
        if (Build.VERSION.SDK_INT >= 21) {
            try {
                int flags = Build.VERSION.SDK_INT >= 23
                        ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                        : PendingIntent.FLAG_UPDATE_CURRENT;
                Intent show = new Intent(context, MainActivity.class);
                show.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                PendingIntent showPi = PendingIntent.getActivity(context, REQ_SHOW, show, flags);
                am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, showPi), pi);
                return;
            } catch (Throwable ignored) {
            }
        }
        try {
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else if (Build.VERSION.SDK_INT >= 23) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (Throwable t) {
            try {
                am.set(AlarmManager.RTC_WAKEUP, at, pi);
            } catch (Throwable ignored) {
            }
        }
    }

    /* ----------------------------------------------------------------- firing */

    private static void fire(Context context, String kind) {
        if (kind == null) return;
        try {
            SharedPreferences sp = context.getSharedPreferences(PrayerWidget.PREFS, Context.MODE_PRIVATE);
            boolean adhanOn = sp.getBoolean("adhanOn", true);
            boolean notifOn = sp.getBoolean("notifOn", true);
            boolean isPrayer = false;
            for (String k : PRAYER_KEYS) {
                if (k.equals(kind)) isPrayer = true;
            }
            if (isPrayer && adhanOn && adhanAllowed(sp, kind)) {
                AdhanService.start(context, sp.getString("adhanKey", "makkah"));
                return;
            }
            if (!notifOn) return;
            if (isPrayer) {
                notify(context, prayerName(context, kind), "حان الآن وقت صلاة " + prayerName(context, kind), true);
            } else if ("azkar_morning".equals(kind)) {
                notify(context, "أذكار الصباح", "لا تنسَ أذكار الصباح — تقبّل الله", false);
            } else if ("azkar_evening".equals(kind)) {
                notify(context, "أذكار المساء", "لا تنسَ أذكار المساء — تقبّل الله", false);
            }
        } catch (Throwable ignored) {
        }
    }

    /* v3.12.46: per-prayer adhan. "adhanOff" is the comma-joined list the Adhan
       tab keeps; a prayer on that list keeps its notification but not its adhan. */
    private static boolean adhanAllowed(SharedPreferences sp, String kind) {
        String off = sp.getString("adhanOff", "");
        if (off == null || off.length() == 0) return true;
        String[] parts = off.split(",");
        for (String p : parts) {
            if (kind.equals(p.trim())) return false;
        }
        return true;
    }

    private static String prayerName(Context c, String key) {
        int id = R.string.p_fajr;
        if ("dhuhr".equals(key)) id = R.string.p_dhuhr;
        else if ("asr".equals(key)) id = R.string.p_asr;
        else if ("maghrib".equals(key)) id = R.string.p_maghrib;
        else if ("isha".equals(key)) id = R.string.p_isha;
        return c.getString(id);
    }

    private static void notify(Context context, String title, String body, boolean loud) {
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "الأذان والتنبيهات",
                        NotificationManager.IMPORTANCE_HIGH);
                ch.setDescription("أوقات الصلاة وأذكار الصباح والمساء");
                if (loud) {
                    ch.setSound(android.provider.Settings.System.DEFAULT_NOTIFICATION_URI,
                            new AudioAttributes.Builder()
                                    .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                    .build());
                }
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(context, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
            int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getActivity(context, 0, open, piFlags);

            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(context, CHANNEL)
                    : new Notification.Builder(context);
            b.setContentTitle(title)
                    .setContentText(body)
                    .setStyle(new Notification.BigTextStyle().bigText(body))
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setAutoCancel(true)
                    .setContentIntent(pi);
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O && loud) {
                b.setDefaults(Notification.DEFAULT_SOUND | Notification.DEFAULT_VIBRATE);
            }
            nm.notify((int) (System.currentTimeMillis() % 100000), b.build());
        } catch (Throwable ignored) {
        }
    }

    private static double num(String s, double fallback) {
        try { return Double.parseDouble(s); } catch (Exception e) { return fallback; }
    }
}

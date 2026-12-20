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
import android.os.Build;

import java.util.Calendar;

/**
 * v3.12.29 — the daily wird reminder.
 *
 * The wird page hands this receiver three facts through the bridge: whether the
 * reminder is on, at which minute it should fire, and whether today's wird is
 * already read. One alarm a day; on a day that is already done it says nothing.
 *
 * Kept apart from PrayerAlarms on purpose: a wird nudge is an ordinary
 * notification, not an alarm clock, so it does not show up as the phone's next
 * alarm and it does not play the adhan.
 */
public class WirdAlarms extends BroadcastReceiver {

    public static final String ACTION_WIRD = "com.walid.noor.WIRD";

    private static final String PREFS = "athar_wird";
    private static final String CHANNEL = "athar_wird";
    private static final int REQ_WIRD = 9300;
    private static final int REQ_WIRD_SHOW = 9301;
    private static final int NOTIF_ID = 9310;

    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            String action = intent == null ? "" : intent.getAction();
            if (ACTION_WIRD.equals(action)) {
                fire(context);
                reschedule(context);
                return;
            }
            if (Intent.ACTION_BOOT_COMPLETED.equals(action)
                    || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)
                    || "android.intent.action.QUICKBOOT_POWERON".equals(action)) {
                reschedule(context);
            }
        } catch (Throwable ignored) {
        }
    }

    /* ---------------------------------------------------------------- bridge */

    /** Called from the page whenever the reminder settings or today's state change. */
    public static void configure(Context c, boolean on, int hour, int minute, boolean doneToday, int targetMin) {
        try {
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            SharedPreferences.Editor e = sp.edit()
                    .putBoolean("on", on)
                    .putInt("hour", hour < 0 || hour > 23 ? 20 : hour)
                    .putInt("minute", minute < 0 || minute > 59 ? 0 : minute)
                    .putInt("target", targetMin <= 0 ? 10 : targetMin);
            String today = todayKey();
            if (doneToday) {
                e.putString("doneDate", today);
            } else if (today.equals(sp.getString("doneDate", ""))) {
                e.putString("doneDate", "");
            }
            e.apply();
            reschedule(c);
        } catch (Throwable ignored) {
        }
    }

    /* ------------------------------------------------------------ scheduling */

    public static void reschedule(Context c) {
        try {
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;

            int flags = Build.VERSION.SDK_INT >= 23
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            Intent i = new Intent(c, WirdAlarms.class).setAction(ACTION_WIRD);
            PendingIntent pi = PendingIntent.getBroadcast(c, REQ_WIRD, i, flags);

            if (!sp.getBoolean("on", false)) {
                am.cancel(pi);
                return;
            }

            Calendar at = Calendar.getInstance();
            at.setTimeInMillis(System.currentTimeMillis());
            at.set(Calendar.HOUR_OF_DAY, sp.getInt("hour", 20));
            at.set(Calendar.MINUTE, sp.getInt("minute", 0));
            at.set(Calendar.SECOND, 0);
            at.set(Calendar.MILLISECOND, 0);
            if (at.getTimeInMillis() <= System.currentTimeMillis() + 5000L) {
                at.add(Calendar.DAY_OF_MONTH, 1);
            }
            long when = at.getTimeInMillis();

            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
            } else if (Build.VERSION.SDK_INT >= 23) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, when, pi);
            }
        } catch (Throwable ignored) {
        }
    }

    /* ----------------------------------------------------------------- firing */

    private static void fire(Context context) {
        try {
            SharedPreferences sp = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            if (!sp.getBoolean("on", false)) return;
            if (todayKey().equals(sp.getString("doneDate", ""))) return;  /* already read today */
            int target = sp.getInt("target", 10);
            String title = "ورد النهارده";
            String body = "لسه ما قريتش وردك النهارده — " + target + " دقيقة قرآن، والاستريك يفضل ماشي.";
            notify(context, title, body);
        } catch (Throwable ignored) {
        }
    }

    private static void notify(Context context, String title, String body) {
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "تنبيه الورد اليومي",
                        NotificationManager.IMPORTANCE_DEFAULT);
                ch.setDescription("تنبيه لما الورد اليومي لسه ما اتقراش");
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(context, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
            open.putExtra("go", "wird");
            int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getActivity(context, REQ_WIRD_SHOW, open, piFlags);

            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    ? new Notification.Builder(context, CHANNEL)
                    : new Notification.Builder(context);
            b.setContentTitle(title)
                    .setContentText(body)
                    .setStyle(new Notification.BigTextStyle().bigText(body))
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setAutoCancel(true)
                    .setContentIntent(pi);
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) b.setDefaults(Notification.DEFAULT_ALL);
            nm.notify(NOTIF_ID, b.build());
        } catch (Throwable ignored) {
        }
    }

    /** Same shape as the page's own day key, so the two sides agree on "today". */
    private static String todayKey() {
        Calendar c = Calendar.getInstance();
        return c.get(Calendar.YEAR) + "-" + (c.get(Calendar.MONTH) + 1) + "-" + c.get(Calendar.DAY_OF_MONTH);
    }
}

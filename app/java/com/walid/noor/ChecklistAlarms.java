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
 * v3.12.46 — the end-of-day reminder for the daily checklist.
 *
 * The checklist page hands this receiver four facts through the bridge: whether
 * the reminder is on, the minute it should fire, the day the facts belong to,
 * and which of the ten items are still open. One alarm a day. If the day is
 * already complete it says nothing at all; if the app was never opened that day
 * the stored day is stale and all ten are still open, so the reminder lists all
 * ten rather than staying silent.
 *
 * Kept apart from PrayerAlarms for the same reason as WirdAlarms: this is an
 * ordinary notification, not an alarm clock, so it never shows up as the
 * phone's next alarm and never plays the adhan.
 */
public class ChecklistAlarms extends BroadcastReceiver {

    public static final String ACTION_DAY = "com.walid.noor.DAY";

    private static final String PREFS = "athar_day";
    private static final String CHANNEL = "athar_day";
    private static final int REQ_DAY = 9400;
    private static final int REQ_DAY_SHOW = 9401;
    private static final int NOTIF_ID = 9410;

    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            String action = intent == null ? "" : intent.getAction();
            if (ACTION_DAY.equals(action)) {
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

    /**
     * Called from the page whenever the reminder settings or today's ticks change.
     *
     * @param on         the reminder switch
     * @param hour       fire hour, local time
     * @param minute     fire minute, local time
     * @param date       the day the remaining list belongs to, same shape as the page's day key
     * @param remaining  labels of the items still open, joined by "|" (may be empty)
     * @param all        all ten labels, joined by "|", used when the stored day is not today
     */
    public static void configure(Context c, boolean on, int hour, int minute,
                                 String date, String remaining, String all, String count) {
        try {
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            sp.edit()
                    .putBoolean("on", on)
                    .putInt("hour", hour < 0 || hour > 23 ? 21 : hour)
                    .putInt("minute", minute < 0 || minute > 59 ? 30 : minute)
                    .putString("date", date == null ? "" : date)
                    .putString("remaining", remaining == null ? "" : remaining)
                    .putString("all", all == null ? "" : all)
                    .putString("count", count == null ? "" : count)
                    .apply();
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
            Intent i = new Intent(c, ChecklistAlarms.class).setAction(ACTION_DAY);
            PendingIntent pi = PendingIntent.getBroadcast(c, REQ_DAY, i, flags);

            if (!sp.getBoolean("on", true)) {
                am.cancel(pi);
                return;
            }

            Calendar at = Calendar.getInstance();
            at.setTimeInMillis(System.currentTimeMillis());
            at.set(Calendar.HOUR_OF_DAY, sp.getInt("hour", 21));
            at.set(Calendar.MINUTE, sp.getInt("minute", 30));
            at.set(Calendar.SECOND, 0);
            at.set(Calendar.MILLISECOND, 0);
            if (at.getTimeInMillis() <= System.currentTimeMillis() + 5000L) {
                at.add(Calendar.DAY_OF_MONTH, 1);
            }
            long when = at.getTimeInMillis();

            /* the same permission the adhan needs on Android 12+: without it the
               alarm is still armed, just inexact, so the reminder may land late
               rather than not at all */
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
            if (!sp.getBoolean("on", true)) return;

            String remaining = sp.getString("remaining", "");
            if (!todayKey().equals(sp.getString("date", ""))) {
                /* the app was not opened today, so nothing has been ticked */
                remaining = sp.getString("all", "");
            }
            if (remaining == null || remaining.length() == 0) return;  /* the day is complete */

            String[] left = remaining.split("\\|");
            StringBuilder body = new StringBuilder();
            for (int i = 0; i < left.length; i++) {
                if (left[i].trim().length() == 0) continue;
                if (body.length() > 0) body.append(" · ");
                body.append(left[i].trim());
            }
            if (body.length() == 0) return;
            /* the count arrives already written in the app's own numerals */
            String count = sp.getString("count", "");
            String title = count.length() == 0 ? "باقي من يومك" : "باقي من يومك · " + count;
            notify(context, title, "لسه فاضل: " + body);
        } catch (Throwable ignored) {
        }
    }

    private static void notify(Context context, String title, String body) {
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "تنبيه آخر اليوم",
                        NotificationManager.IMPORTANCE_DEFAULT);
                ch.setDescription("تنبيه واحد آخر اليوم باللي لسه فاضل في قائمة يومك");
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(context, MainActivity.class);
            open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
            open.putExtra("go", "day");
            int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent pi = PendingIntent.getActivity(context, REQ_DAY_SHOW, open, piFlags);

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

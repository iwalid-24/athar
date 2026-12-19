package com.walid.noor;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Build;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.widget.RemoteViews;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/** Home screen widget: hijri date, countdown ring to the next prayer and the daily times. */
public class PrayerWidget extends AppWidgetProvider {

    private static final String TAG = "AtharWidget";

    public static final String ACTION_REFRESH = "com.walid.noor.WIDGET_REFRESH";
    public static final String PREFS = "athar_widget";
    private static final int REQ_REFRESH = 41;

    private static final int GOLD = Color.parseColor("#D9B24C");
    private static final int WHITE = Color.parseColor("#F4F1E8");
    private static final int MUTED = Color.parseColor("#8A8A8A");

    private static final int[] WIDGET_BG = {
            R.drawable.widget_bg_0, R.drawable.widget_bg_1, R.drawable.widget_bg_2,
            R.drawable.widget_bg_3, R.drawable.widget_bg_4
    };

    private static final int[] LAYOUTS = {
            R.layout.widget_prayer, R.layout.widget_prayer_b, R.layout.widget_prayer_c
    };

    private static final int[] CELL_NAME = {R.id.w_c1n, R.id.w_c2n, R.id.w_c3n, R.id.w_c4n, R.id.w_c5n, R.id.w_c6n};
    private static final int[] CELL_TIME = {R.id.w_c1t, R.id.w_c2t, R.id.w_c3t, R.id.w_c4t, R.id.w_c5t, R.id.w_c6t};
    private static final int[] CELL_MARK = {R.id.w_c1m, R.id.w_c2m, R.id.w_c3m, R.id.w_c4m, R.id.w_c5m, R.id.w_c6m};

    private static class Out {
        RemoteViews views;
        long msToNext;
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        try {
            long ms = 1800000L;
            for (int id : ids) {
                Out out = buildOut(context, bucketOf(manager, id));
                if (out.views == null) {
                    Log.e(TAG, "refusing to bind a null RemoteViews for widget " + id);
                    continue;
                }
                manager.updateAppWidget(id, out.views);
                ms = out.msToNext;
            }
            schedule(context, ms);
        } catch (Exception e) {
            Log.e(TAG, "widget update failed", e);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (ACTION_REFRESH.equals(intent.getAction())) updateAll(context);
    }

    public static void updateAll(Context context) {
        try {
            AppWidgetManager manager = AppWidgetManager.getInstance(context);
            int[] ids = manager.getAppWidgetIds(new ComponentName(context, PrayerWidget.class));
            if (ids == null || ids.length == 0) return;
            long ms = 1800000L;
            for (int id : ids) {
                Out out = buildOut(context, bucketOf(manager, id));
                if (out.views == null) {
                    Log.e(TAG, "refusing to bind a null RemoteViews for widget " + id);
                    continue;
                }
                manager.updateAppWidget(id, out.views);
                ms = out.msToNext;
            }
            schedule(context, ms);
        } catch (Exception e) {
            Log.e(TAG, "widget update failed", e);
        }
    }

    /* v3.12.26: the widget arms exactly one alarm, and it is a plain inexact
       non-wakeup one at the next minute boundary. Inexact alarms do not draw on the
       allow-while-idle quota that Doze limits to one fire every nine minutes, so the
       adhan's alarm clock is never pushed aside by the widget. The trade-off is
       honest: while the device is awake the minute countdown stays fresh; while it
       sleeps the alarm fires when the device wakes, and the platform's own
       updatePeriodMillis (30 min) plus every prayer and every app open cover the rest. */
    private static void schedule(Context context, long msToNext) {
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            Intent tick = new Intent(context, PrayerWidget.class).setAction(ACTION_REFRESH);
            int flags = Build.VERSION.SDK_INT >= 23
                    ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                    : PendingIntent.FLAG_UPDATE_CURRENT;
            PendingIntent tpi = PendingIntent.getBroadcast(context, 42, tick, flags);
            long now = System.currentTimeMillis();
            am.set(AlarmManager.RTC, now + (60000L - now % 60000L) + 200L, tpi);
        } catch (Throwable ignored) {
        }
    }

    private static double num(String s, double fallback) {
        try { return Double.parseDouble(s); } catch (Exception e) { return fallback; }
    }

    /** how much room the launcher actually gave us: 0 compact, 1 medium, 2 roomy */
    private static int bucketOf(AppWidgetManager manager, int id) {
        int h = 0;
        try {
            android.os.Bundle o = manager.getAppWidgetOptions(id);
            h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
        } catch (Throwable ignored) {
        }
        if (h >= 280) return 2;
        if (h >= 222) return 1;
        return 0;
    }

    private static Out buildOut(Context context, int bucket) {
        if (bucket < 0 || bucket > 2) bucket = 0;
        try {
            return buildOutInner(context, bucket);
        } catch (Throwable e) {
            // never let a bind throw: an empty RemoteViews still loads, a crash shows "Can't load widget"
            Log.e(TAG, "bind failed for bucket " + bucket, e);
            Out out = new Out();
            try {
                out.views = new RemoteViews(context.getPackageName(), LAYOUTS[bucket]);
            } catch (Throwable ignored) {
            }
            out.msToNext = 30L * 60L * 1000L;
            return out;
        }
    }

    private static Out buildOutInner(Context context, int bucket) {
        SharedPreferences sp = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String city = sp.getString("city", "الإسكندرية");
        double lat = num(sp.getString("lat", "31.2001"), 31.2001);
        double lng = num(sp.getString("lng", "29.9187"), 29.9187);
        String tzName = sp.getString("tz", "Africa/Cairo");
        String method = sp.getString("method", "egypt");
        boolean hanafi = sp.getBoolean("hanafi", false);
        boolean h12 = "12".equals(sp.getString("clock", "12"));
        boolean arDigits = !"en".equals(sp.getString("widgetDigits", "ar"));
        boolean arLang = !"en".equals(sp.getString("lang", "ar"));

        TimeZone tz = TimeZone.getTimeZone(tzName);
        long now = System.currentTimeMillis();
        double offset = tz.getOffset(now) / 3600000.0;

        Calendar cal = Calendar.getInstance(tz);
        cal.setTimeInMillis(now);
        int y = cal.get(Calendar.YEAR), mo = cal.get(Calendar.MONTH) + 1, d = cal.get(Calendar.DAY_OF_MONTH);
        boolean friday = cal.get(Calendar.DAY_OF_WEEK) == Calendar.FRIDAY;

        PrayerCalc.Times t = PrayerCalc.compute(lat, lng, offset, y, mo, d, method, hanafi);
        double[] v = {t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha};

        double nowH = cal.get(Calendar.HOUR_OF_DAY) + cal.get(Calendar.MINUTE) / 60.0
                + cal.get(Calendar.SECOND) / 3600.0;

        int nextIdx = -1;
        for (int i = 0; i < 6; i++) {
            if (i == 1) continue;               // sunrise is not a prayer
            if (v[i] > nowH) { nextIdx = i; break; }
        }

        double nextAt, prevAt;
        String nextName;
        if (nextIdx < 0) {
            Calendar tomorrow = (Calendar) cal.clone();
            tomorrow.add(Calendar.DAY_OF_MONTH, 1);
            PrayerCalc.Times tm = PrayerCalc.compute(lat, lng, offset, tomorrow.get(Calendar.YEAR),
                    tomorrow.get(Calendar.MONTH) + 1, tomorrow.get(Calendar.DAY_OF_MONTH), method, hanafi);
            nextAt = 24 + tm.fajr;
            prevAt = v[5];
            nextIdx = 0;
            nextName = context.getString(R.string.p_fajr);
        } else {
            nextAt = v[nextIdx];
            nextName = prayerName(context, nextIdx, friday);
            prevAt = v[5] - 24;
            for (int i = 0; i < 6; i++) {
                if (i == 1) continue;
                if (v[i] <= nowH && v[i] > prevAt) prevAt = v[i];
            }
        }

        long msToNext = Math.max(0L, Math.round((nextAt - nowH) * 3600000.0));

        // the ring shows the time LEFT in the interval: full right after a prayer,
        // draining to empty as the next one arrives
        double frac = (nextAt > prevAt) ? (nowH - prevAt) / (nextAt - prevAt) : 0;
        if (frac < 0) frac = 0;
        if (frac > 1) frac = 1;
        int step = (int) Math.round((1 - frac) * 24);
        if (step < 0) step = 0;
        if (step > 23) step = 23;
        int ringId = context.getResources().getIdentifier(
                step < 10 ? "ring_0" + step : "ring_" + step, "drawable", context.getPackageName());

        Out out = new Out();
        RemoteViews rv = new RemoteViews(context.getPackageName(), LAYOUTS[bucket]);
        int alpha = sp.getInt("alpha", 0);
        if (alpha < 0) alpha = 0;
        if (alpha > 4) alpha = 4;
        rv.setInt(R.id.w_root, "setBackgroundResource", WIDGET_BG[alpha]);
        rv.setTextViewText(R.id.w_city, city);
        rv.setTextViewText(R.id.w_hijri, hijri(tz, now, arDigits));
        rv.setTextViewText(R.id.w_next_name, nextName);
        if (ringId != 0) rv.setImageViewResource(R.id.w_ring, ringId);

        /* the countdown: a Chronometer the launcher ticks by itself, hours:minutes:seconds.
           Kept as its own block so it can be dropped or swapped without touching
           anything else on the widget. */
        if (Build.VERSION.SDK_INT >= 24) {
            try {
                long base = SystemClock.elapsedRealtime() + Math.max(0L, msToNext);
                rv.setChronometer(R.id.w_countdown, base, "%s", true);
                rv.setChronometerCountDown(R.id.w_countdown, true);
            } catch (Throwable ignored) {
                rv.setTextViewText(R.id.w_countdown, arDigits ? arabicDigits(hhmmLeft(msToNext)) : hhmmLeft(msToNext));
            }
        } else {
            rv.setTextViewText(R.id.w_countdown, arDigits ? arabicDigits(hhmmLeft(msToNext)) : hhmmLeft(msToNext));
        }

        for (int i = 0; i < 6; i++) {
            int color = WHITE;
            if (i == 1) color = MUTED;
            if (i == nextIdx) color = GOLD;
            String name = (i == 1) ? context.getString(R.string.p_sunrise) : prayerName(context, i, friday);
            rv.setTextViewText(CELL_NAME[i], name);
            rv.setTextColor(CELL_NAME[i], color);
            setClock(rv, CELL_TIME[i], CELL_MARK[i], v[i], h12, arDigits, arLang, color);
        }

        if (bucket >= 1) {
            rv.setTextViewText(R.id.w_greg, greg(tz, now, arDigits));
        }
        if (bucket >= 2) {
            try {
                double duhaS = t.sunrise + 20.0 / 60.0;
                rv.setTextViewText(R.id.w_c7n, context.getString(R.string.p_duha));
                rv.setTextColor(R.id.w_c7n, WHITE);
                setClock(rv, R.id.w_c7t, R.id.w_c7m, duhaS, h12, arDigits, arLang, WHITE);
                rv.setTextViewText(R.id.w_c8n, context.getString(R.string.p_qiyam));
                rv.setTextColor(R.id.w_c8n, WHITE);
                Calendar tmr = (Calendar) cal.clone();
                tmr.add(Calendar.DAY_OF_MONTH, 1);
                PrayerCalc.Times t2 = PrayerCalc.compute(lat, lng, offset, tmr.get(Calendar.YEAR),
                        tmr.get(Calendar.MONTH) + 1, tmr.get(Calendar.DAY_OF_MONTH), method, hanafi);
                double night = (24 + t2.fajr) - v[4];
                double qiyam = night > 0 ? v[4] + 2 * night / 3 : v[5];
                setClock(rv, R.id.w_c8t, R.id.w_c8m, qiyam, h12, arDigits, arLang, WHITE);
            } catch (Throwable ignored) {
            }
        }

        Intent open = new Intent(context, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int flags = Build.VERSION.SDK_INT >= 23
                ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                : PendingIntent.FLAG_UPDATE_CURRENT;
        rv.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(context, 1, open, flags));

        /* v3.12.28: this assignment is the bug that killed 3.12.27. Without it
           buildOutInner returned a null RemoteViews, updateAppWidget got null and the
           widget never bound at all. Never let it go missing again. */
        if (rv == null) throw new IllegalStateException("RemoteViews is null");
        out.views = rv;
        out.msToNext = msToNext;
        return out;
    }

    /** remaining time as HH:MM, matching the countdown ring format */
    private static final char[] AR_DIGITS = {'\u0660', '\u0661', '\u0662', '\u0663', '\u0664',
            '\u0665', '\u0666', '\u0667', '\u0668', '\u0669'};

    /** Writes one row's time: digits in their fixed box, marker in its own, so every
        row lines up whatever the marker glyph or the digit widths are. */
    private static void setClock(RemoteViews rv, int digitsId, int markId, double hours,
                                 boolean h12, boolean arDigits, boolean arLang, int color) {
        rv.setTextViewText(digitsId, clockDigits(hours, h12, arDigits));
        rv.setTextColor(digitsId, color);
        rv.setTextViewText(markId, clockMarker(hours, h12, arLang));
        rv.setTextColor(markId, color);
    }

    private static int clockMinutes(double hours) {
        if (Double.isNaN(hours)) return -1;
        int total = (int) (Math.round(hours * 3600.0) / 60);
        return ((total % 1440) + 1440) % 1440;
    }

    private static String clockDigits(double hours, boolean h12, boolean arDigits) {
        int total = clockMinutes(hours);
        if (total < 0) return "--:--";
        int h = total / 60, m = total % 60;
        if (h12) {
            h = h % 12;
            if (h == 0) h = 12;
        }
        String out = (h < 10 ? "0" + h : String.valueOf(h)) + ":" + (m < 10 ? "0" + m : String.valueOf(m));
        return arDigits ? arabicDigits(out) : out;
    }

    private static String clockMarker(double hours, boolean h12, boolean arLang) {
        int total = clockMinutes(hours);
        if (!h12 || total < 0) return "";
        return total < 720 ? (arLang ? "\u0635" : "AM") : (arLang ? "\u0645" : "PM");
    }

    /** Every number the widget prints goes through here when Arabic-Indic digits are on. */
    private static String arabicDigits(String s) {
        StringBuilder b = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            b.append(c >= '0' && c <= '9' ? AR_DIGITS[c - '0'] : c);
        }
        return b.toString();
    }

    private static String hhmmLeft(long ms) {
        long total = Math.max(0L, ms) / 1000L;
        long h = total / 3600, m = (total % 3600) / 60;
        return (h < 10 ? "0" + h : String.valueOf(h)) + ":" + (m < 10 ? "0" + m : String.valueOf(m));
    }

    private static String greg(TimeZone tz, long now, boolean arDigits) {
        try {
            SimpleDateFormat f = new SimpleDateFormat("EEEE d MMMM", new Locale("ar"));
            f.setTimeZone(tz);
            String out = f.format(new Date(now));
            return arDigits ? arabicDigits(out) : out;
        } catch (Exception e) {
            return "";
        }
    }

    private static String prayerName(Context c, int idx, boolean friday) {
        if (idx == 0) return c.getString(R.string.p_fajr);
        if (idx == 2) return c.getString(friday ? R.string.p_jumua : R.string.p_dhuhr);
        if (idx == 3) return c.getString(R.string.p_asr);
        if (idx == 4) return c.getString(R.string.p_maghrib);
        if (idx == 5) return c.getString(R.string.p_isha);
        return c.getString(R.string.p_sunrise);
    }

    /** e.g. "الجمعة 9 رجب 1448" */
    private static String hijri(TimeZone tz, long now, boolean arDigits) {
        try {
            String weekday = new SimpleDateFormat("EEEE", new Locale("ar")).format(new Date(now));
            if (Build.VERSION.SDK_INT >= 24) {
                android.icu.util.IslamicCalendar ic = new android.icu.util.IslamicCalendar();
                ic.setCalculationType(android.icu.util.IslamicCalendar.CalculationType.ISLAMIC_UMALQURA);
                ic.setTimeZone(android.icu.util.TimeZone.getTimeZone(tz.getID()));
                ic.setTimeInMillis(now);
                int day = ic.get(android.icu.util.Calendar.DATE);
                int month = ic.get(android.icu.util.Calendar.MONTH);
                int year = ic.get(android.icu.util.Calendar.YEAR);
                String[] months = {"محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
                        "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"};
                String out = weekday + " " + day + " " + months[Math.max(0, Math.min(11, month))] + " " + year;
                return arDigits ? arabicDigits(out) : out;
            }
            return weekday;
        } catch (Exception e) {
            return "";
        }
    }
}

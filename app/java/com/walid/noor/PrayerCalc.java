package com.walid.noor;

/** Prayer time calculation (same astronomical method as the app's JS engine). */
public class PrayerCalc {

    public static class Times {
        public double fajr, sunrise, dhuhr, asr, maghrib, isha;
    }

    private static final double DEG = Math.PI / 180.0;

    private static double dsin(double d) { return Math.sin(d * DEG); }
    private static double dcos(double d) { return Math.cos(d * DEG); }
    private static double dtan(double d) { return Math.tan(d * DEG); }
    private static double darcsin(double x) { return Math.asin(x) / DEG; }
    private static double darccos(double x) { return Math.acos(x) / DEG; }
    private static double darctan2(double y, double x) { return Math.atan2(y, x) / DEG; }
    private static double darccot(double x) { return Math.atan(1.0 / x) / DEG; }

    private static double fixAngle(double a) {
        a = a - 360.0 * Math.floor(a / 360.0);
        return a < 0 ? a + 360.0 : a;
    }

    private static double fixHour(double a) {
        a = a - 24.0 * Math.floor(a / 24.0);
        return a < 0 ? a + 24.0 : a;
    }

    private static double julian(int y, int m, int d) {
        if (m <= 2) { y -= 1; m += 12; }
        double A = Math.floor(y / 100.0);
        double B = 2 - A + Math.floor(A / 4.0);
        return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
    }

    private static double[] sunPosition(double jd) {
        double D = jd - 2451545.0;
        double g = fixAngle(357.529 + 0.98560028 * D);
        double q = fixAngle(280.459 + 0.98564736 * D);
        double L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
        double e = 23.439 - 0.00000036 * D;
        double RA = fixHour(darctan2(dcos(e) * dsin(L), dcos(L)) / 15.0);
        double eqt = q / 15.0 - RA;
        if (eqt > 12) eqt -= 24;
        if (eqt < -12) eqt += 24;
        return new double[]{darcsin(dsin(e) * dsin(L)), eqt};
    }

    public static double[] methodAngles(String method) {
        if ("mwl".equals(method)) return new double[]{18.0, 17.0};
        if ("umm".equals(method)) return new double[]{18.5, 0.0};
        if ("isna".equals(method)) return new double[]{15.0, 15.0};
        if ("karachi".equals(method)) return new double[]{18.0, 18.0};
        return new double[]{19.5, 17.5};   // Egyptian General Authority
    }

    public static Times compute(double lat, double lng, double tz, int y, int m, int d,
                                String method, boolean hanafi) {
        double[] ang = methodAngles(method);
        double fajrAngle = ang[0], ishaAngle = ang[1];
        double asrFactor = hanafi ? 2 : 1;
        double jd = julian(y, m, d) - lng / (15 * 24);
        double decl = sunPosition(jd + 0.5 - tz / 24)[0];
        double eqt = sunPosition(jd + 0.5 - tz / 24)[1];
        double noon = fixHour(12 - eqt);

        Times t = new Times();
        t.fajr = fixHour(angleTime(fajrAngle, true, noon, decl, lat) + (tz - lng / 15));
        t.sunrise = fixHour(angleTime(0.833, true, noon, decl, lat) + (tz - lng / 15));
        t.dhuhr = fixHour(noon + 1.0 / 60.0 + (tz - lng / 15));
        double asrAngle = -darccot(asrFactor + dtan(Math.abs(lat - decl)));
        t.asr = fixHour(angleTime(asrAngle, false, noon, decl, lat) + (tz - lng / 15));
        t.maghrib = fixHour(angleTime(0.833, false, noon, decl, lat) + (tz - lng / 15));
        if ("umm".equals(method)) {
            t.isha = fixHour(t.maghrib + 90.0 / 60.0);
        } else {
            t.isha = fixHour(angleTime(ishaAngle, false, noon, decl, lat) + (tz - lng / 15));
        }
        return t;
    }

    private static double angleTime(double angle, boolean beforeNoon, double noon, double decl, double lat) {
        double c = (-dsin(angle) - dsin(decl) * dsin(lat)) / (dcos(decl) * dcos(lat));
        if (c > 1 || c < -1) return 0;
        double t = darccos(c) / 15.0;
        return noon + (beforeNoon ? -t : t);
    }

    public static String hhmm(double hours) {
        if (Double.isNaN(hours)) return "--:--";
        int total = (int) (Math.round(hours * 3600.0) / 60);
        total = ((total % 1440) + 1440) % 1440;
        int h = total / 60, m = total % 60;
        return two(h) + ":" + two(m);
    }

    private static String two(int v) { return v < 10 ? "0" + v : String.valueOf(v); }
}

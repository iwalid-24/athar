/* Prayer times (standard astronomical method, PrayTimes-compatible) */
var PrayerTimes = (function () {
  var DEG = Math.PI / 180;
  function dsin(d) { return Math.sin(d * DEG); }
  function dcos(d) { return Math.cos(d * DEG); }
  function dtan(d) { return Math.tan(d * DEG); }
  function darcsin(x) { return Math.asin(x) / DEG; }
  function darccos(x) { return Math.acos(x) / DEG; }
  function darctan2(y, x) { return Math.atan2(y, x) / DEG; }
  function darccot(x) { return Math.atan(1 / x) / DEG; }
  function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
  function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = fixHour(darctan2(dcos(e) * dsin(L), dcos(L)) / 15);
    var eqt = q / 15 - RA;
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: eqt };
  }

  var METHODS = {
    egypt:   { name: 'الهيئة المصرية العامة للمساحة', fajr: 19.5, isha: 17.5 },
    mwl:     { name: 'رابطة العالم الإسلامي', fajr: 18, isha: 17 },
    umm:     { name: 'أم القرى (مكة المكرمة)', fajr: 18.5, isha: 90, ishaMinutes: 90 },
    isna:    { name: 'ISNA', fajr: 15, isha: 15 },
    karachi: { name: 'جامعة العلوم الإسلامية كراتشي', fajr: 18, isha: 18 }
  };

  function compute(o) {
    var lat = o.lat, lng = o.lng, tz = o.tz;
    var m = METHODS[o.method] || METHODS.egypt;
    var asrFactor = o.hanafi ? 2 : 1;
    var jd = julian(o.y, o.m, o.d) - lng / (15 * 24);

    function sunAngleTime(angle, ccw) {
      var decl = sunPosition(jd + 0.5 - tz / 24).decl;   // rough first pass
      var noon = midDay();
      var c = (-dsin(angle) - dsin(decl) * dsin(lat)) / (dcos(decl) * dcos(lat));
      if (c > 1 || c < -1) return null;   // sun never reaches the angle
      var t = darccos(c) / 15;
      return noon + (ccw ? -t : t);
    }
    function midDay() {
      var eqt = sunPosition(jd + 0.5 - tz / 24).eqt;
      return fixHour(12 - eqt);
    }
    function asrTime() {
      var decl = sunPosition(jd + 0.5 - tz / 24).decl;
      var angle = -darccot(asrFactor + dtan(Math.abs(lat - decl)));
      return sunAngleTime(angle, false);
    }

    var noon = midDay();
    var t = {
      fajr: sunAngleTime(m.fajr, true),
      sunrise: sunAngleTime(0.833, true),
      dhuhr: noon + 1 / 60,          // ~1 minute after true noon
      asr: asrTime(),
      maghrib: sunAngleTime(0.833, false),
      isha: sunAngleTime(m.isha, false)
    };
    var shift = tz - lng / 15;          /* solar time -> local clock time */
    var out = {};
    for (var k in t) out[k] = t[k] == null ? null : fixHour(t[k] + shift);
    out.noon = fixHour(noon + shift);
    if (m.ishaMinutes) {
      out.isha = out.maghrib == null ? null : fixHour(out.maghrib + m.ishaMinutes / 60);
    }
    return out;
  }

  /* offset of a time zone from UTC, in hours, at a given instant */
  function tzOffset(date, timeZone) {
    try {
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      var parts = dtf.formatToParts(date), map = {};
      for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
      var asUTC = Date.UTC(+map.year, +map.month - 1, +map.day,
        +map.hour % 24, +map.minute, +map.second);
      return (asUTC - Math.floor(date.getTime() / 1000) * 1000) / 3600000;
    } catch (e) {
      return -date.getTimezoneOffset() / 60;
    }
  }

  /* times as real Date instants for one calendar day in `timeZone` */
  function timesForDay(y, mo, d, lat, lng, timeZone, method, hanafi) {
    var guess = new Date(Date.UTC(y, mo - 1, d, 12, 0, 0));
    var tz = tzOffset(guess, timeZone);
    var hours = compute({ lat: lat, lng: lng, tz: tz, y: y, m: mo, d: d, method: method, hanafi: hanafi });
    var base = Date.UTC(y, mo - 1, d, 0, 0, 0);
    var res = { date: base };
    for (var k in hours) {
      if (hours[k] == null) { res[k] = null; continue; }
      res[k] = new Date(base + Math.round((hours[k] - tz) * 3600000));
    }
    return res;
  }

  return { compute: compute, timesForDay: timesForDay, tzOffset: tzOffset, METHODS: METHODS };
})();
if (typeof module !== 'undefined') module.exports = PrayerTimes;

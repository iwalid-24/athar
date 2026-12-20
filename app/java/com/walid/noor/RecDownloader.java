package com.walid.noor;

import android.content.Context;
import android.net.Uri;

import org.json.JSONArray;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * v3.12.30 — offline recitations.
 *
 * One background thread pulls the surahs the page asks for, one file at a time,
 * into the app's own folder (getExternalFilesDir/rec/<reciter>/NNN.mp3). Files
 * already there are skipped, so a stopped download resumes where it left off and
 * nothing is ever fetched twice. The page polls the count for its progress bar.
 *
 * v3.12.36 — a stop no longer throws away the bytes already written. The file in
 * flight stays as NNN.mp3.<gen>.part, and the next start asks the server for the
 * rest of it with a Range header, so he continues from the exact byte he stopped
 * on instead of starting that surah over.
 *
 * The folder belongs to the app: no storage permission is needed, and
 * uninstalling Athar removes every downloaded file with it.
 */
public class RecDownloader {

    private static final Object LOCK = new Object();
    private static Thread worker;
    private static volatile boolean stop;
    /* v3.12.35: every start gets its own generation. A stop and a quick start
       can then never leave the old thread writing into the new one's file, and
       a start is never dropped because the old thread was slow to die. */
    private static volatile int gen = 0;
    private static volatile String currentRid = "";
    private static volatile int currentSurah = 0;
    /* live byte counters for the file being written, so the bar in the app moves
       with the download instead of jumping when a file lands */
    private static volatile long curDone = 0;
    private static volatile long curTotal = 0;

    /* ------------------------------------------------------------------ files */

    static File dir(Context c, String rid) {
        File base = c.getExternalFilesDir("rec");
        if (base == null) base = new File(c.getFilesDir(), "rec");
        File d = new File(base, rid);
        if (!d.exists()) d.mkdirs();
        return d;
    }

    static File fileFor(Context c, String rid, int surah) {
        return new File(dir(c, rid), String.format("%03d.mp3", surah));
    }

    public static String path(Context c, String rid, int surah) {
        try {
            File f = fileFor(c, rid, surah);
            if (f.exists() && f.length() > 4096) return Uri.fromFile(f).toString();
        } catch (Throwable ignored) {
        }
        return "";
    }

    public static String files(Context c, String rid) {
        JSONArray a = new JSONArray();
        try {
            File d = dir(c, rid);
            for (int i = 1; i <= 114; i++) {
                File f = new File(d, String.format("%03d.mp3", i));
                if (f.exists() && f.length() > 4096) a.put(i);
            }
        } catch (Throwable ignored) {
        }
        return a.toString();
    }

    public static long bytes(Context c, String rid) {
        long n = 0;
        try {
            File[] fs = dir(c, rid).listFiles();
            if (fs != null) for (File f : fs) {
                if (f.isFile() && !f.getName().endsWith(".part")) n += f.length();
            }
        } catch (Throwable ignored) {
        }
        return n;
    }

    static int count(Context c, String rid) {
        int n = 0;
        try {
            File d = dir(c, rid);
            for (int i = 1; i <= 114; i++) {
                File f = new File(d, String.format("%03d.mp3", i));
                if (f.exists() && f.length() > 4096) n++;
            }
        } catch (Throwable ignored) {
        }
        return n;
    }

    /** Everything the page needs to draw the sheet, in one call. */
    public static String state(Context c, String rid) {
        org.json.JSONObject o = new org.json.JSONObject();
        try {
            o.put("running", running());
            o.put("rid", currentRid);
            o.put("surah", currentSurah);
            o.put("done", curDone);
            o.put("total", curTotal);
            o.put("have", count(c, rid));
            o.put("bytes", bytes(c, rid));
        } catch (Throwable ignored) {
        }
        return o.toString();
    }

    public static void delete(Context c, String rid, int surah) {
        try {
            fileFor(c, rid, surah).delete();
            File p = partFor(c, rid, surah);
            if (p != null) p.delete();
        } catch (Throwable ignored) {
        }
    }

    public static void deleteAll(Context c, String rid) {
        try {
            File[] fs = dir(c, rid).listFiles();
            if (fs != null) for (File f : fs) f.delete();
        } catch (Throwable ignored) {
        }
    }

    /** v3.12.36: the unfinished file a stop left behind, so a resume can
        continue from the byte it stopped on instead of starting over. */
    static File partFor(Context c, String rid, int surah) {
        File best = null;
        try {
            File[] fs = dir(c, rid).listFiles();
            if (fs == null) return null;
            String pre = String.format("%03d.mp3.", surah);
            for (File f : fs) {
                String nm = f.getName();
                if (!nm.startsWith(pre) || !nm.endsWith(".part")) continue;
                if (best == null || f.length() > best.length()) best = f;
            }
        } catch (Throwable ignored) {
        }
        return (best != null && best.length() > 0) ? best : null;
    }

    /* -------------------------------------------------------------- downloading */

    public static boolean running() {
        return worker != null && worker.isAlive() && !stop;
    }

    public static String status() {
        return currentRid + ":" + currentSurah;
    }

    public static void stop() {
        stop = true;
        gen++;
    }

    public static void start(Context c, final String rid, final String server, final int[] surahs) {
        final Context app = c.getApplicationContext();
        synchronized (LOCK) {
            if (worker != null && worker.isAlive()) {
                stop = true;
                gen++;
                try {
                    worker.join(400);
                } catch (Throwable ignored) {
                }
            }
            stop = false;
            final int myGen = ++gen;
            worker = new Thread(new Runnable() {
                @Override
                public void run() {
                    for (int i = 0; i < surahs.length; i++) {
                        if (stop || gen != myGen) break;
                        int n = surahs[i];
                        if (n < 1 || n > 114) continue;
                        File f = fileFor(app, rid, n);
                        if (f.exists() && f.length() > 4096) continue;
                        currentRid = rid;
                        currentSurah = n;
                        /* v3.12.36: a stopped file keeps every byte it has; the
                           next request asks the server for the rest of it */
                        File part = partFor(app, rid, n);
                        long from = part != null ? part.length() : 0;
                        File tmp = part != null ? part : new File(f.getAbsolutePath() + "." + myGen + ".part");
                        HttpURLConnection con = null;
                        InputStream in = null;
                        FileOutputStream out = null;
                        try {
                            URL u = new URL(server + String.format("%03d.mp3", n));
                            con = (HttpURLConnection) u.openConnection();
                            con.setConnectTimeout(20000);
                            con.setReadTimeout(45000);
                            con.setInstanceFollowRedirects(true);
                            con.setRequestProperty("User-Agent", "Athar/3.12.36 (Android)");
                            if (from > 0) con.setRequestProperty("Range", "bytes=" + from + "-");
                            int code = con.getResponseCode();
                            if (code == 416) {
                                /* nothing past that byte on the server: start over */
                                try { con.disconnect(); } catch (Throwable ignored) {}
                                tmp.delete();
                                from = 0;
                                tmp = new File(f.getAbsolutePath() + "." + myGen + ".part");
                                con = (HttpURLConnection) u.openConnection();
                                con.setConnectTimeout(20000);
                                con.setReadTimeout(45000);
                                con.setInstanceFollowRedirects(true);
                                con.setRequestProperty("User-Agent", "Athar/3.12.36 (Android)");
                                code = con.getResponseCode();
                            }
                            if (code != 200 && code != 206) continue;
                            boolean append = (code == 206 && from > 0);
                            if (!append && from > 0) {
                                /* the server sent the whole file instead of the rest */
                                tmp.delete();
                                tmp = new File(f.getAbsolutePath() + "." + myGen + ".part");
                                from = 0;
                            }
                            long len = con.getContentLength();
                            curTotal = from + (len > 0 ? len : 0);
                            curDone = from;
                            in = con.getInputStream();
                            out = new FileOutputStream(tmp, append);
                            byte[] buf = new byte[32768];
                            int r;
                            while ((r = in.read(buf)) > 0) {
                                if (stop || gen != myGen) break;
                                out.write(buf, 0, r);
                                curDone += r;
                            }
                            out.flush();
                            out.close();
                            out = null;
                            boolean whole = !stop && gen == myGen && tmp.length() > 4096
                                    && (len <= 0 || tmp.length() >= from + len);
                            if (whole) {
                                f.delete();
                                tmp.renameTo(f);
                            }
                            /* a stop leaves the part file exactly where it was */
                            if (gen == myGen) {
                                curDone = 0;
                                curTotal = 0;
                            }
                        } catch (Throwable t) {
                            try {
                                if (out != null) out.close();
                            } catch (Throwable ignored) {
                            }
                        } finally {
                            try {
                                if (in != null) in.close();
                            } catch (Throwable ignored) {
                            }
                            try {
                                if (con != null) con.disconnect();
                            } catch (Throwable ignored) {
                            }
                        }
                    }
                    if (gen == myGen) {
                        currentRid = "";
                        currentSurah = 0;
                        curDone = 0;
                        curTotal = 0;
                    }
                }
            }, "athar-rec");
            worker.start();
        }
    }
}

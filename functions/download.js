const APK_URL =
  "https://github.com/red-eye4656/Offlo-Pay/releases/download/offlopay-android-v1.0-beta01/app-release.apk";

export async function onRequestGet() {
  try {
    const upstream = await fetch(APK_URL, {
      redirect: "follow"
    });

    if (!upstream.ok) {
      return new Response("APK download temporarily unavailable", {
        status: 502
      });
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": "application/vnd.android.package-archive",
        "Content-Disposition": 'attachment; filename="OffloPay.apk"',
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return new Response("APK download failed", {
      status: 502
    });
  }
}

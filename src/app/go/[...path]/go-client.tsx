"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";

import { APP_STORE_URL } from "@/lib/launch";

export default function GoClient({ appLink, what, qr }: { appLink: string; what: string; qr: string }) {
  // Phones get the app opened for them; computers get the code to scan
  // (null while the page is first drawn on the server, before there's a device to look at)
  const phone = useSyncExternalStore(
    () => () => {},
    () => /iPhone|iPad|iPod|Android/i.test(navigator.userAgent),
    () => null,
  );
  useEffect(() => {
    if (phone) window.location.href = appLink;
  }, [phone, appLink]);

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-sm w-full flex flex-col items-center gap-6 text-center">
        <Image src="/icon.png" alt="Tripseek" width={72} height={72} style={{ borderRadius: 16 }} />
        <h1 className="text-2xl font-bold text-black">Open {what} in Tripseek</h1>
        {phone === false ? (
          <>
            <p className="text-sm text-black/60">Scan this with your iPhone&apos;s camera. It opens {what} in the Tripseek app.</p>
            <div className="w-[200px] h-[200px]" dangerouslySetInnerHTML={{ __html: qr }} />
          </>
        ) : (
          <>
            <a href={appLink} className="w-full h-12 rounded-full bg-black text-white font-semibold flex items-center justify-center">Open in Tripseek</a>
            <p className="text-sm text-black/60">Don&apos;t have Tripseek yet? Get it, then come back here and tap Open.</p>
            <a href={APP_STORE_URL} className="w-full h-12 rounded-full border border-black/15 font-semibold text-black flex items-center justify-center">Get Tripseek on the App Store</a>
          </>
        )}
      </div>
    </main>
  );
}

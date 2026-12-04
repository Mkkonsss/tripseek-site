import { Metadata } from "next";
import QRCode from "qrcode";

import GoClient from "./go-client";

export const metadata: Metadata = {
  title: "Open in Tripseek",
  description: "Open this in the Tripseek app.",
  robots: { index: false },
};

// What each kind of link opens in the app, in plain words
const WHAT: Record<string, string> = { book: "this booking", trip: "this trip", chat: "your Tripseek chat", bookings: "your bookings" };

/**
 * tripseekapp.com/go/…: hands a link from an AI assistant (ChatGPT, Claude…) to the Tripseek app.
 * /go/book/<id> opens that hotel or flight's booking sheet; /go/trip/<id> opens the trip; /go/chat and
 * /go/bookings open the Tripseek chat and My Bookings. On an
 * iPhone it opens the app straight away; on a computer it shows a code to scan with the phone.
 */
export default async function GoPage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const clean = path.map((p) => p.replace(/[^A-Za-z0-9_-]/g, "")).filter(Boolean).slice(0, 3);
  const here = `https://www.tripseekapp.com/go/${clean.join("/")}`;
  const qr = await QRCode.toString(here, { type: "svg", margin: 1, width: 200 });
  return <GoClient appLink={`tripseek://${clean.join("/")}`} what={WHAT[clean[0]] ?? "this"} qr={qr} />;
}

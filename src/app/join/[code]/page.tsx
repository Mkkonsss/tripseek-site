import { Metadata } from "next";
import Image from "next/image";

import { APP_STORE_URL } from "@/lib/launch";

// A group chat's code starts with CHAT-, a trip's with TRV-
const isChat = (code: string) => /^CHAT-/i.test(decodeURIComponent(code));
const titleFor = (code: string) => (isChat(code) ? "You're invited to a group chat" : "You're invited on a trip");

// (Never the trip or the chat itself: a link's preview can be seen by anyone it's forwarded to)
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const title = titleFor(code);
  const description = isChat(code) ? "Open the link in Tripseek to join the chat." : "Open the link in Tripseek to see the trip and join.";
  return {
    title,
    description,
    openGraph: { title, description, siteName: "Tripseek", images: ["https://tripseekapp.com/og-image.png"] },
    twitter: { title, description },
    robots: { index: false },
  };
}

// With the app, iPhone opens the link in it and this page is never seen. Without it, straight to the
// App Store, once: coming back here afterwards shows the button that opens their invite.
const TO_THE_STORE = `try{if(/iPhone|iPod|iPad/.test(navigator.userAgent)&&!sessionStorage.getItem("store")){sessionStorage.setItem("store","1");location.href=${JSON.stringify(APP_STORE_URL)}}}catch(e){}`;

export default async function JoinPage({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code).toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 20);
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-16">
      <script dangerouslySetInnerHTML={{ __html: TO_THE_STORE }} />
      <div className="max-w-sm w-full flex flex-col items-center text-center">
        <Image src="/sign-up-hero.png" alt="Tripseek" width={80} height={80} className="mb-8" />
        <h1 className="text-3xl font-bold text-black tracking-tight">{titleFor(code)}</h1>
        <p className="mt-3 text-base text-black/60">Get Tripseek on your iPhone, then come back here and open your invite.</p>
        <a
          href={APP_STORE_URL}
          className="mt-8 w-full bg-black text-white py-4 rounded-full text-base font-semibold hover:bg-black/80 transition-colors"
        >
          Get Tripseek
        </a>
        <a
          href={`tripseek://join?code=${code}`}
          className="mt-3 w-full bg-black/5 text-black py-4 rounded-full text-base font-semibold hover:bg-black/10 transition-colors"
        >
          Open my invite
        </a>
        <p className="mt-6 text-sm text-black/40">Your code is {code}</p>
      </div>
    </main>
  );
}

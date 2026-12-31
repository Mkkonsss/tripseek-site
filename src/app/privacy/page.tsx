import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/nav";

export const metadata: Metadata = {
  title: "Privacy Policy — Tripseek",
  description: "How Tripseek collects, uses, and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Nav */}
      <Nav variant="dark" />

      <article className="max-w-2xl mx-auto px-6 py-16 w-full">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Privacy Policy</h1>
        <p className="text-sm text-black/40 mb-12">Last updated: December 30, 2026</p>

        <div className="prose prose-sm max-w-none space-y-10 text-black/80 leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">1. Introduction</h2>
            <p>
              Digital Vector Corp. (&quot;Tripseek,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the Tripseek mobile application. This Privacy Policy explains what we collect, how we use it, who we share it with, and the choices you have. If you disagree with it, please don&apos;t use the app.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">2. Information We Collect</h2>
            <h3 className="font-medium text-black mb-2">Information you provide</h3>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li><strong>Account information:</strong> your email address and password, and your name if you choose to add it. If you use Sign in with Apple, Apple shares your name and email (or a private relay address) with us.</li>
              <li><strong>Travel preferences:</strong> interests, pace, budget, and other settings, including dietary needs and accessibility or mobility needs if you choose to add them.</li>
              <li><strong>Trip data:</strong> destinations, dates, itineraries, activities, notes, boards, and bookings you add.</li>
              <li><strong>AI chat messages:</strong> what you send to Tripseek AI and its replies.</li>
              <li><strong>Things you import or share:</strong> links, text, and screenshots you add to boards or share to Tripseek from other apps (Share &rarr; Tripseek). For a shared link, our servers look up the page&apos;s public title and description so Tripseek knows what it&apos;s about.</li>
              <li><strong>Setup interview:</strong> your answers when you set up Tripseek (a trip you loved, what you love doing, anything to keep in mind, what&apos;s next), which you can change in the app.</li>
              <li><strong>Voice:</strong> if you talk to Tripseek (the mic, a call, or the setup interview), Apple&apos;s speech recognition turns what you say into text (Apple may do this on your device or on its servers, under Apple&apos;s privacy policy), and only that text is sent to us. To recognise names better, the names of your trips&apos; places and plans are given to Apple&apos;s recognizer as hints. Tripseek&apos;s spoken replies are made from its reply text by Google Cloud Text-to-Speech.</li>
              <li><strong>Flights and hotels you book in Tripseek:</strong> for flights, each traveler&apos;s title, name, date of birth and gender as on their passport, their passport details if you add them, any frequent-flyer number, seats and bags, plus a contact email and phone number; for hotels, the guest&apos;s name and email. We send these to our booking partner Nuit&eacute;e (LiteAPI) and the airline or hotel only when you tap Book, and keep the booking details (reference, flights or stay, times, price, rules) with your trip. If you change a booking in Tripseek, the new booking is made the same way and the old one is cancelled.</li>
              <li><strong>Travel documents:</strong> passports you save in Profile &rarr; Travel documents are kept <strong>only on your iPhone</strong>, in its encrypted Keychain, and are never stored on our servers. To fill forms and check entry rules, only your passport&apos;s issuing country and expiry date are sent with your messages to Tripseek. The passport number leaves your phone only inside a flight booking you make.</li>
              <li><strong>Price watches:</strong> flight routes, hotels and dates you ask Tripseek to watch, and the prices it finds.</li>
              <li><strong>Shared costs:</strong> costs you log on a trip, who paid, and who they&apos;re split between (by the names you use).</li>
              <li><strong>What Tripseek remembers:</strong> lasting facts you tell Tripseek about yourself (for example your passport country or home airport) so it can help on future trips. You can ask Tripseek to forget them, or contact us to delete them.</li>
              <li><strong>Emails Tripseek sends for you:</strong> the recipient, subject, and message of emails you approve (see Section 5), including compensation claims to airlines and change requests to our booking partner&apos;s flight team, and the replies to them that reach our address (kept in full so you can read them in the app).</li>
              <li><strong>Forwarded booking emails:</strong> confirmation emails you forward to our booking address. We keep the booking details we extract, plus the email&apos;s subject and sender &mdash; not the full email.</li>
              <li><strong>Username:</strong> Tripseek gives you a username based on your name (you can change it in your profile) so friends can find you and add you to trips and group chats.</li>
              <li><strong>Group chats:</strong> messages you send in group chats, who is in each chat, votes in polls, and when you last read a chat. Tripseek AI reads a group chat&apos;s recent messages when someone in it asks Tripseek something.</li>
              <li><strong>Reports and feedback:</strong> if you rate or report an AI reply, we keep that reply and the reason you gave. If you report someone in a group chat, we keep the report, the reason, and a copy of the message you reported, so our team can review it.</li>
              <li><strong>Blocks:</strong> the people you block. Only you can see who you&apos;ve blocked; the person you block isn&apos;t told.</li>
              <li><strong>Support requests:</strong> anything you send us by email.</li>
            </ul>
            <h3 className="font-medium text-black mb-2">Information collected automatically</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Location:</strong> if you allow it, your device&apos;s location while you use the app, to show places near you and to suggest things to do nearby. When you send &ldquo;My location&rdquo; in the Tripseek chat, it&apos;s sent with that message so Tripseek can suggest places close to you, and the area name (for example a neighborhood and city) is kept with the message. If you turn on <strong>Nearby alerts</strong> (and allow location &ldquo;Always&rdquo;), then only on the days of a trip your phone sends its location every few hundred metres, even when the app is closed, so Tripseek can tell you when you&apos;re a few minutes from a place you planned or saved. Each location is compared with your places and then discarded. You can turn Nearby alerts off in the app at any time. We don&apos;t keep a history of where you&apos;ve been.</li>
              <li><strong>Travel Memory:</strong> preferences Tripseek learns from your choices (for example, places you save or skip). You can view, delete, or turn this off in the app.</li>
              <li><strong>Device and diagnostics:</strong> device type, operating system, an app-generated device identifier, crash reports, and performance data.</li>
              <li><strong>Usage data:</strong> features used and screens viewed, to keep the app working well.</li>
              <li><strong>Subscription status:</strong> your Tripseek Pro plan and renewal date. Apple handles payment; we never see your card details.</li>
              <li><strong>Notification token:</strong> if you allow notifications, a push token so Tripseek can message you about your trips (alerts, updates, and replies).</li>
            </ul>
            <h3 className="font-medium text-black mt-4 mb-2">Features that stay on your device</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Calendar:</strong> if you turn it on, Tripseek adds your trips and plans to a &ldquo;Tripseek&rdquo; calendar on your iPhone. It only writes to that calendar and doesn&apos;t send your other calendar events to us.</li>
              <li><strong>Apple Wallet:</strong> when you add a booking to Wallet, our servers make the pass from that booking&apos;s details and give it to your iPhone. We don&apos;t keep a copy of the pass.</li>
              <li><strong>Siri:</strong> &ldquo;Ask Tripseek&rdquo; and other Siri shortcuts open the app with your question; Apple handles the voice part.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">3. How We Use Your Information</h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide, operate, and maintain the Tripseek app</li>
              <li>Generate and personalize trip plans and recommendations</li>
              <li>Answer your messages with Tripseek AI</li>
              <li>Book, change and cancel flights and hotels you ask for, and tell you when an airline changes your flight</li>
              <li>Email businesses, airlines and our booking partner on your behalf when you approve it, and follow up on replies and claims</li>
              <li>Watch prices and tell you when something you watch or booked gets cheaper</li>
              <li>Find places from the links and screenshots you import, and pull booking details from emails you forward</li>
              <li>Sync your trips across your devices and share trips you choose to share</li>
              <li>Send trip reminders and alerts you&apos;ve allowed</li>
              <li>Manage your subscription and usage limits</li>
              <li>Review reports, respond to support requests, and fix problems</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">4. Tripseek AI (Anthropic)</h2>
            <p className="mb-3">
              Tripseek AI is powered by our AI provider, Anthropic (Claude). It only runs after you turn it on in the app, which asks for your permission the first time you use an AI feature. When it&apos;s on, the content you give an AI feature &mdash; your messages, setup interview answers, links (with the page title and description we look up), screenshots and photos you share, forwarded booking emails, and replies to emails Tripseek sent for you &mdash; is sent to Anthropic together with relevant trip details, your travel preferences (including dietary and accessibility needs), for nearby suggestions, your location, and, if you saved a passport, its issuing country and expiry date (never its number).
            </p>
            <p>
              Anthropic processes this data only to produce responses for you, under its agreement with us, and doesn&apos;t use it to train its models. You can turn Tripseek AI off at any time in Profile &rarr; Settings &rarr; Tripseek AI. While it&apos;s off, nothing is sent to Anthropic, AI features are paused, and booking emails you forward are not read.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">5. Emails Tripseek sends for you</h2>
            <p className="mb-3">
              Tripseek can email businesses on your behalf, such as asking a hotel for a late check-in or a restaurant for a table, and send compensation claims to airlines. It only sends an email you asked for or said yes to, and in the chat it shows you the email first. If a business doesn&apos;t answer, Tripseek tells you and offers a follow-up, which also waits for your yes. The one exception is a request about a flight you booked in Tripseek: we follow that up with our booking partner ourselves until it answers. By default the email is sent in your name from a Tripseek address (guests@tripseekapp.com, or bookings@tripseekapp.com for claims) through our email provider Resend: it includes your name and the booking details you&apos;d expect, you&apos;re copied on it, and replies go to you and to Tripseek. When a reply reaches Tripseek, it&apos;s shown in full in your chat, and if it didn&apos;t already reach you, it&apos;s forwarded to your email address. To find a business&apos;s email address, our servers may look at that business&apos;s public website; nothing about you is sent to it.
            </p>
            <h3 className="font-medium text-black mb-2">Gmail (optional)</h3>
            <p className="mb-3">
              You can instead connect your Gmail account so these emails go from your own address. Connecting is optional and happens on Google&apos;s own sign-in page.
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li><strong>What we ask Google for:</strong> permission to send email from your account, and your Gmail address. Tripseek does <strong>not</strong> ask for permission to read your inbox and cannot see your emails.</li>
              <li><strong>When we send:</strong> only after Tripseek has shown you the email and you said yes to it in the chat or tapped Send. That includes follow-ups. Tripseek never sends an email from your Gmail on its own.</li>
              <li><strong>What we send and keep:</strong> the email you approved goes from your address to the recipient you saw. We keep the recipient, subject, and message so you can see what was sent and so Tripseek can tell you when they reply. Replies reach you as normal; they are also sent to bookings@tripseekapp.com (set as a reply address), so Tripseek can let you know about them.</li>
              <li><strong>How drafts are written:</strong> Tripseek AI (Anthropic, see Section 4) writes the draft from your conversation. No Gmail data is used to train AI models, by us or by Anthropic.</li>
              <li><strong>Tokens:</strong> the access Google gives us is stored encrypted on our servers, is never shown in the app, and is only used to send the emails you approve.</li>
              <li><strong>Disconnecting:</strong> tap Remove next to Gmail in the app (Tripseek tab &rarr; +) to revoke our access at Google and delete it from our servers. You can also remove Tripseek at <a href="https://myaccount.google.com/permissions" className="underline">myaccount.google.com/permissions</a>.</li>
            </ul>
            <p>
              Tripseek&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{' '}
              <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline">Google API Services User Data Policy</a>, including the Limited Use requirements. We don&apos;t use Gmail data for advertising, don&apos;t sell it, and don&apos;t let people read it unless you ask us to (for example, for support), it&apos;s needed for security or to comply with the law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">6. Tripseek in ChatGPT and Claude</h2>
            <p className="mb-3">
              You can add Tripseek to ChatGPT (by OpenAI) or Claude (by Anthropic) and use it there: finding hotels and flights, planning and changing trips, checking your bookings, and the other things Tripseek does in the app. You connect it yourself, by signing in to Tripseek from ChatGPT or Claude and tapping Allow. You can disconnect it at any time in that assistant&apos;s settings (for example ChatGPT&apos;s Plugins or Claude&apos;s Connectors).
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><strong>What the assistant sends Tripseek:</strong> only what each request needs, such as a destination and dates for a hotel search, the change you asked for on a trip, or the text of an email you asked Tripseek to write. Tripseek never receives your chat history or the assistant&apos;s memory.</li>
              <li><strong>What Tripseek sends back:</strong> the results you asked for, which can include your trips, bookings (with confirmation numbers), the travel preferences Tripseek knows, and what Tripseek is working on for you. The assistant shows these to you, and OpenAI or Anthropic handle them under their own privacy policies.</li>
              <li><strong>What we keep:</strong> which assistant you connected and when it last used Tripseek (so the app can show it as connected), plus the same records as when you use Tripseek in the app: searches you run (kept for a day so you can book them), trips and changes you make, costs you log, and emails or claims you send. Notes about what was done from an assistant also appear in your Tripseek chat.</li>
              <li><strong>Your OK first:</strong> anything that changes your trip, logs a cost, or sends an email or claim waits for your yes, given in that conversation or with a tap. You always pay yourself, on Tripseek&apos;s secure payment page or in the Tripseek app, never in the chat. Cancelling a booking, or changing one that costs money, always waits for your own yes too.</li>
              <li><strong>Photos on Tripseek&apos;s cards</strong> load through our server (mcp.tripseekapp.com, run on Cloudflare) because the assistants only show images from the connected service; the photos are passed through and not kept, and nothing about you is sent to the sites they come from.</li>
            </ul>
            <p className="mb-3">
              Using Tripseek in an assistant counts toward your plan&apos;s monthly messages and trip builds, the same as in the app.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">7. Service Providers</h2>
            <p className="mb-3">We use these service providers to run Tripseek:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Supabase</strong> (hosted on AWS) &mdash; database, accounts, and server functions</li>
              <li><strong>Anthropic</strong> &mdash; Tripseek AI (see Section 4)</li>
              <li><strong>Google (Gmail)</strong> &mdash; only if you connect Gmail: sends the emails you approve from your account (see Section 5)</li>
              <li><strong>Nuit&eacute;e (LiteAPI)</strong> &mdash; searches and books flights and hotels, and handles changes, cancellations and airline updates; receives your search (places, dates, number of travelers) and, when you book, each traveler&apos;s details (see Section 2), which it passes to the airline or hotel. Nuit&eacute;e is the seller of record and takes the payment. If you ask Tripseek to have the flight team change a booking, Nuit&eacute;e&apos;s team receives the request, the booking and your email address</li>
              <li><strong>Stripe</strong> &mdash; card and Apple Pay payments for bookings, on Nuit&eacute;e&apos;s behalf; your card details go straight to Stripe (we never see your full card number), along with the amount</li>
              <li><strong>Duffel</strong> &mdash; flights booked in Tripseek before late November 2026; holds those bookings&apos; traveler and contact details</li>
              <li><strong>OAG and AeroDataBox</strong> &mdash; live flight status (delays, gates, cancellations); receive only flight numbers and dates, not who is flying</li>
              <li><strong>adsb.lol</strong> &mdash; a public aircraft-tracking network we ask whether a flight is in the air yet; it receives only the flight&apos;s call sign, nothing about you</li>
              <li><strong>Photon</strong> &mdash; runs Tripseek&apos;s iMessage line, if you text Tripseek; receives your phone number and the messages you and Tripseek send</li>
              <li><strong>Google Cloud Text-to-Speech</strong> &mdash; turns Tripseek&apos;s replies into its spoken voice; receives the reply text only</li>
              <li><strong>Google Maps Platform</strong> &mdash; place search, details, and photos; receives search terms and, for nearby results, a location</li>
              <li><strong>Apple</strong> &mdash; Sign in with Apple, App Store payments, weather forecasts (Apple WeatherKit), which receive a trip&apos;s location and dates, and push notifications, including the travel-day flight updates on your Lock Screen (Live Activities), which receive the flight&apos;s details shown there</li>
              <li><strong>Expo</strong> &mdash; app updates, plus crash and performance reports</li>
              <li><strong>OpenStreetMap services</strong> (OpenStreetMap Foundation map tiles, Photon by Komoot, Overpass API, OSRM, and Nominatim) &mdash; maps, place lookups, and driving times. Your device contacts these directly, so they receive your IP address and the areas or places being looked up</li>
              <li><strong>SerpApi</strong> &mdash; flight searches; receives the airports and dates searched</li>
              <li><strong>OpenAI (ChatGPT) and Anthropic (Claude)</strong> &mdash; only if you add Tripseek to them: they send Tripseek your requests and receive the results (see Section 6)</li>
              <li><strong>Cloudflare</strong> &mdash; runs mcp.tripseekapp.com, the address ChatGPT and Claude connect to (it passes sign-ins, requests and card photos through, see Section 6), and receives emails sent to tripseekapp.com addresses, including forwarded booking emails, and passes them on to us (SendGrid did this until early November 2026)</li>
              <li><strong>Resend</strong> &mdash; sends account emails (sign-up confirmation, password reset), booking confirmations, and the emails Tripseek sends for you (Section 5); receives your email address and those emails&apos; recipients and content</li>
              <li><strong>Stay22 and Booking.com</strong> &mdash; when you tap a hotel or activity booking link, you go to Booking.com through Stay22, which records the click for our affiliate commission</li>
              <li><strong>SafetyWing</strong> &mdash; when you tap a travel insurance link, you go to SafetyWing, which records the click for our referral commission</li>
              <li><strong>eSIM partner (Airalo)</strong> &mdash; when you tap Get an eSIM, you go to our eSIM partner, which records the click for our commission</li>
              <li><strong>Airlines and businesses you ask Tripseek to contact</strong> &mdash; receive the email you approved, your name, booking details and email address</li>
            </ul>
            <p className="mt-3">
              We share personal data with these providers only as needed for them to provide their service to Tripseek, and we require them to give your data the same or equal protection as described in this Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">8. Sharing</h2>
            <p className="mb-3">We do not sell your personal information, and we don&apos;t use it to track you across other companies&apos; apps or websites. We share it only:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>With service providers</strong> listed in Section 6</li>
              <li><strong>With businesses and airlines you ask Tripseek to contact:</strong> the email you approved, your name, the booking details in it, and your email address (you&apos;re copied)</li>
              <li><strong>When you share a trip:</strong> people you invite can see and edit it, and anyone with a trip&apos;s share link can view its details</li>
              <li><strong>In group chats:</strong> everyone in a chat sees your name, username, profile photo, messages and votes. If the chat is about a trip, Tripseek may mention that trip&apos;s plans, flights and stays in the chat, but only when everyone in the chat is on that trip. It never shares your passport details, payment details or what you owe in a group chat.</li>
              <li><strong>For legal reasons:</strong> if required by law, court order, or a government authority</li>
              <li><strong>In a business transfer:</strong> as part of a merger, acquisition, or sale of assets, with notice to you</li>
              <li><strong>With your consent:</strong> for anything else, only if you explicitly agree</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">9. Data Storage and Security</h2>
            <p>
              Your data is stored with Supabase on AWS and is encrypted in transit (TLS) and at rest. Database access rules mean each account can only read its own data. Some data is also stored on your device for offline use. Travel documents (passports) are stored only on your device, in the iPhone Keychain. No method of transmission or storage is 100% secure, but we work to protect your information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">10. Your Choices and Rights</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Turn off Tripseek AI</strong> in Profile &rarr; Settings &rarr; Tripseek AI to stop sending data to Anthropic.</li>
              <li><strong>Location, photos, and notifications</strong> can be turned off at any time in your iPhone&apos;s Settings. The app keeps working without them.</li>
              <li><strong>Travel Memory</strong> can be paused or cleared in the app.</li>
              <li><strong>Disconnect Gmail</strong> at any time: Tripseek tab &rarr; + &rarr; Remove next to Gmail.</li>
              <li><strong>Export your data</strong> from Profile &rarr; Settings &rarr; Account &rarr; Export my data.</li>
              <li><strong>Delete your account</strong> from Profile &rarr; Settings &rarr; Account &rarr; Delete account (see Section 11).</li>
            </ul>
            <p className="mt-3">
              Depending on where you live (for example in the EEA, UK, or California), you may also have the right to access, correct, delete, or port your data, and to object to or restrict processing. We don&apos;t sell personal information or share it for cross-context behavioral advertising. To exercise any right, contact <a href="mailto:privacy@tripseekapp.com" className="underline">privacy@tripseekapp.com</a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">11. Data Retention and Deletion</h2>
            <p>
              We keep your data while your account is active. When you delete your account in the app, we delete your account and its associated data from our database right away, revoke Sign in with Apple if you used it, and revoke Tripseek&apos;s Gmail access if you connected it. Copies in backups are removed within 30 days, except where the law requires us to keep something longer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">12. Children&apos;s Privacy</h2>
            <p>
              Tripseek is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child has given us personal information, contact us and we will delete it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">13. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will tell you about significant changes in the app and update the &quot;Last updated&quot; date above.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-black mb-3">14. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-3 p-4 border border-black/10 rounded-xl text-sm">
              <p className="font-medium">Tripseek (Digital Vector Corp.)</p>
              <p className="text-black/60 mt-1">
                <a href="mailto:privacy@tripseekapp.com" className="underline">privacy@tripseekapp.com</a>
              </p>
            </div>
          </section>

        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-black/10 py-8 px-6 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-black/40">
          <span>© {new Date().getFullYear()} Digital Vector Corp. Tripseek is operated by Digital Vector Corp. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-black transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

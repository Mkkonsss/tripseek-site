"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createClient, type User } from "@supabase/supabase-js";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/launch";

type Details = { client: { name: string }; scope?: string };

/** What an assistant can do with Tripseek once allowed (the tools on Tripseek's MCP server). */
const CAN = [
  "See your trips and bookings",
  "Search hotels and flights, and get one ready for you to pay for",
  "Build and change your trips",
  "Pass your requests to Tripseek, like checking in, watching a price or emailing a hotel",
];

export default function ConsentClient({ authorizationId }: { authorizationId: string }) {
  const supabase = useMemo(
    () => createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: "pkce" } }),
    [],
  );
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [details, setDetails] = useState<Details | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Who's signed in on this browser (also finishes Sign in with Apple when it comes back here)
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  // Signed in: which assistant is asking (or straight back to it, if they allowed it before)
  useEffect(() => {
    if (!user || !authorizationId) return;
    supabase.auth.oauth.getAuthorizationDetails(authorizationId).then(({ data, error: e }) => {
      // Supabase's own reason, so a real problem can be told from an old link
      if (e || !data) { setError(`Couldn't open this sign-in (${e?.message ?? "no details"}). Start again from your assistant.`); return; }
      if ("authorization_id" in data) setDetails(data as Details);
      else window.location.href = (data as { redirect_url: string }).redirect_url;
    });
  }, [user, authorizationId, supabase]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: e2 } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (e2) setError("That email and password don't match a Tripseek account.");
    setBusy(false);
  }

  async function apple() {
    setError(null);
    const { error: e2 } = await supabase.auth.signInWithOAuth({ provider: "apple", options: { redirectTo: window.location.href } });
    if (e2) setError("Sign in with Apple isn't available here yet. Use your email and password.");
  }

  async function answer(allow: boolean) {
    setBusy(true);
    const { data, error: e2 } = allow
      ? await supabase.auth.oauth.approveAuthorization(authorizationId, { skipBrowserRedirect: true })
      : await supabase.auth.oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true });
    if (e2 || !data?.redirect_url) { setError("Something went wrong. Start again from your assistant."); setBusy(false); return; }
    window.location.href = data.redirect_url;
  }

  const shell = (children: React.ReactNode) => (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-sm w-full flex flex-col items-center gap-6">
        <Image src="/icon.png" alt="Tripseek" width={72} height={72} style={{ borderRadius: 16 }} />
        {children}
      </div>
    </main>
  );

  if (!authorizationId) {
    return shell(<p className="text-center text-black/60">Open this page from your AI assistant (ChatGPT, Claude…) when it asks you to sign in to Tripseek.</p>);
  }
  if (user === undefined) return shell(<p className="text-black/50">Loading…</p>);

  if (!user) {
    return shell(
      <>
        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-black">Sign in to Tripseek</h1>
          <p className="text-sm text-black/60">Use the account you have in the Tripseek app.</p>
        </div>
        <button onClick={apple} className="w-full h-12 rounded-full bg-black text-white font-semibold">
          Continue with Apple
        </button>
        <div className="w-full flex items-center gap-3 text-xs text-black/40"><span className="flex-1 h-px bg-black/10" />or<span className="flex-1 h-px bg-black/10" /></div>
        <form onSubmit={signIn} className="w-full flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm text-black/70" htmlFor="email">
            Email
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 px-4 rounded-xl border border-black/15 text-black text-base" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-black/70" htmlFor="password">
            Password
            <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 px-4 rounded-xl border border-black/15 text-black text-base" />
          </label>
          <button type="submit" disabled={busy} className="h-12 rounded-full border border-black/15 font-semibold text-black disabled:opacity-50">
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        {error ? <p className="text-sm text-red-600 text-center">{error}</p> : null}
        <p className="text-xs text-black/40 text-center">Forgot your password? Reset it in the Tripseek app.</p>
      </>,
    );
  }

  if (error) return shell(<p className="text-center text-red-600">{error}</p>);
  if (!details) return shell(<p className="text-black/50">Loading…</p>);

  return shell(
    <>
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-black">Connect {details.client.name} to Tripseek</h1>
        <p className="text-sm text-black/60">Signed in as {user.email ?? "your Tripseek account"}</p>
      </div>
      <div className="w-full border border-black/10 rounded-2xl p-5 flex flex-col gap-3">
        <p className="text-sm font-medium text-black">{details.client.name} will be able to:</p>
        <ul className="flex flex-col gap-2 text-sm text-black/70">
          {CAN.map((c) => <li key={c}>· {c}</li>)}
        </ul>
        <p className="text-xs text-black/50">Tripseek asks you before it sends an email or cancels anything, and only you can pay.</p>
      </div>
      <div className="w-full flex flex-col gap-2">
        <button onClick={() => answer(true)} disabled={busy} className="h-12 rounded-full bg-black text-white font-semibold disabled:opacity-50">Allow</button>
        <button onClick={() => answer(false)} disabled={busy} className="h-12 rounded-full text-black/60 font-medium">Cancel</button>
      </div>
      <button onClick={() => supabase.auth.signOut({ scope: "local" })} className="text-xs text-black/40 underline">Not you? Sign out</button>
    </>,
  );
}

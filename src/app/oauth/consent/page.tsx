import { Metadata } from "next";
import ConsentClient from "./consent-client";

export const metadata: Metadata = {
  title: "Sign in to Tripseek",
  description: "Connect Tripseek to your AI assistant.",
  robots: { index: false },
};

/**
 * "Sign in to Tripseek" for AI assistants (ChatGPT, Claude…). Supabase's OAuth server sends people
 * here with an authorization_id; they sign in with their Tripseek account and allow the assistant.
 */
export default async function ConsentPage({
  searchParams,
}: {
  searchParams: Promise<{ authorization_id?: string }>;
}) {
  const { authorization_id } = await searchParams;
  return <ConsentClient authorizationId={authorization_id ?? ""} />;
}

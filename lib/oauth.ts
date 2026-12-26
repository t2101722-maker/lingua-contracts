import { createHash, randomBytes } from "node:crypto";

export type OAuthProvider = "google" | "github" | "yandex";

export const OAUTH_PROVIDERS: OAuthProvider[] = ["google", "github", "yandex"];

type ProviderDef = {
  label: string;
  clientIdEnv: string;
  clientSecretEnv: string;
  authorizeUrl: string;
  tokenUrl: string;
  scope: string;
  pkce: boolean;
};

const PROVIDERS: Record<OAuthProvider, ProviderDef> = {
  google: {
    label: "Google",
    clientIdEnv: "GOOGLE_CLIENT_ID",
    clientSecretEnv: "GOOGLE_CLIENT_SECRET",
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
    pkce: true,
  },
  github: {
    label: "GitHub",
    clientIdEnv: "GITHUB_CLIENT_ID",
    clientSecretEnv: "GITHUB_CLIENT_SECRET",
    authorizeUrl: "https://github.com/login/oauth/authorize",
    tokenUrl: "https://github.com/login/oauth/access_token",
    scope: "read:user user:email",
    pkce: false,
  },
  yandex: {
    label: "Yandex",
    clientIdEnv: "YANDEX_CLIENT_ID",
    clientSecretEnv: "YANDEX_CLIENT_SECRET",
    authorizeUrl: "https://oauth.yandex.com/authorize",
    tokenUrl: "https://oauth.yandex.com/token",
    scope: "login:email login:info",
    pkce: false,
  },
};

export function isOAuthProvider(value: string): value is OAuthProvider {
  return (OAUTH_PROVIDERS as string[]).includes(value);
}

export function oauthLabel(provider: OAuthProvider): string {
  return PROVIDERS[provider].label;
}

export function oauthCredentials(provider: OAuthProvider) {
  const def = PROVIDERS[provider];
  const clientId = process.env[def.clientIdEnv] ?? "";
  const clientSecret = process.env[def.clientSecretEnv] ?? "";
  return { def, clientId, clientSecret, configured: Boolean(clientId && clientSecret) };
}

/** Providers that have a client id and secret in the environment. */
export function configuredOAuthProviders(): OAuthProvider[] {
  return OAUTH_PROVIDERS.filter((p) => oauthCredentials(p).configured);
}

/** Public site address for OAuth redirects. */
export function appOrigin(req: Request): string {
  const env = (process.env.APP_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "")
    .trim()
    .replace(/\/+$/, "");
  if (env) return env;

  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (host) {
    const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);
    const proto =
      req.headers.get("x-forwarded-proto") ?? (local ? "http" : "https");
    return `${proto}://${host}`;
  }
  return new URL(req.url).origin;
}

export function callbackUrl(req: Request, provider: OAuthProvider): string {
  return `${appOrigin(req)}/api/auth/oauth/${provider}/callback`;
}

export function createPkce(): { verifier: string; challenge: string } {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export function buildAuthorizeUrl(
  provider: OAuthProvider,
  params: { redirectUri: string; state: string; codeChallenge?: string }
): string {
  const { def, clientId } = oauthCredentials(provider);
  const url = new URL(def.authorizeUrl);
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", params.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", def.scope);
  url.searchParams.set("state", params.state);
  if (def.pkce && params.codeChallenge) {
    url.searchParams.set("code_challenge", params.codeChallenge);
    url.searchParams.set("code_challenge_method", "S256");
  }
  return url.toString();
}

export type OAuthProfile = {
  id: string;
  email: string;
  name: string;
  avatar: string;
};

type Json = Record<string, unknown>;

async function fetchJson(url: string, init: RequestInit): Promise<Json | null> {
  try {
    const res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as unknown;
    return data && typeof data === "object" ? (data as Json) : null;
  } catch {
    return null;
  }
}

/**
 * Exchanges the one-time code for an access token and loads the profile.
 * Returns only a verified email; otherwise null.
 */
export async function exchangeCodeAndFetchProfile(
  provider: OAuthProvider,
  code: string,
  redirectUri: string,
  verifier: string
): Promise<OAuthProfile | null> {
  const { def, clientId, clientSecret, configured } = oauthCredentials(provider);
  if (!configured) return null;

  const form = new URLSearchParams();
  form.set("grant_type", "authorization_code");
  form.set("code", code);
  form.set("client_id", clientId);
  form.set("client_secret", clientSecret);
  form.set("redirect_uri", redirectUri);
  if (def.pkce && verifier) form.set("code_verifier", verifier);

  if (provider === "google") {
    const token = await fetchJson(def.tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: form.toString(),
    });
    const access = typeof token?.access_token === "string" ? token.access_token : "";
    if (!access) return null;
    const info = await fetchJson(
      "https://openidconnect.googleapis.com/v1/userinfo",
      { headers: { Authorization: `Bearer ${access}` } }
    );
    if (!info || info.email_verified !== true) return null;
    const email = typeof info.email === "string" ? info.email.toLowerCase() : "";
    const id = info.sub !== undefined ? String(info.sub) : "";
    if (!email || !id) return null;
    return {
      id,
      email,
      name: typeof info.name === "string" ? info.name : "",
      avatar: typeof info.picture === "string" ? info.picture : "",
    };
  }

  if (provider === "github") {
    const token = await fetchJson(def.tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: form.toString(),
    });
    const access = typeof token?.access_token === "string" ? token.access_token : "";
    if (!access) return null;
    const headers = {
      Authorization: `Bearer ${access}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "LinguaContracts",
    };
    const user = await fetchJson("https://api.github.com/user", { headers });
    const emailsRaw = await fetchJson("https://api.github.com/user/emails", {
      headers,
    });
    if (!user || !user.id) return null;
    const emails = Array.isArray(emailsRaw) ? emailsRaw : [];
    const list = emails.filter(
      (e): e is { email: string; primary?: boolean; verified?: boolean } =>
        Boolean(e && typeof e === "object" && typeof (e as Json).email === "string")
    );
    const pick =
      list.find((e) => e.primary && e.verified) ??
      list.find((e) => e.verified);
    if (!pick) return null;
    return {
      id: String(user.id),
      email: pick.email.toLowerCase(),
      name:
        typeof user.name === "string"
          ? user.name
          : typeof user.login === "string"
            ? user.login
            : "",
      avatar: typeof user.avatar_url === "string" ? user.avatar_url : "",
    };
  }

  // Yandex
  const token = await fetchJson(def.tokenUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: form.toString(),
  });
  const access = typeof token?.access_token === "string" ? token.access_token : "";
  if (!access) return null;
  const info = await fetchJson("https://login.yandex.ru/info?format=json", {
    headers: { Authorization: `OAuth ${access}` },
  });
  if (!info || !info.id) return null;
  const rawEmail =
    typeof info.default_email === "string" && info.default_email
      ? info.default_email
      : Array.isArray(info.emails) &&
          typeof info.emails[0] === "string"
        ? info.emails[0]
        : "";
  if (!rawEmail) return null;
  const avatar =
    info.is_avatar_empty === false && typeof info.default_avatar_id === "string"
      ? `https://avatars.yandex.net/get-yapic/${info.default_avatar_id}/islands-200`
      : "";
  return {
    id: String(info.id),
    email: rawEmail.toLowerCase(),
    name:
      typeof info.real_name === "string"
        ? info.real_name
        : typeof info.display_name === "string"
          ? info.display_name
          : typeof info.login === "string"
            ? info.login
            : "",
    avatar,
  };
}

import { createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { WaitlistSubmission } from "./waitlist";

export const DEFAULT_GOOGLE_SHEET_ID = "1q4_Lpf-36PJeuByKi5Axt7vUDcQL4IsEPA5ZJJpSUHs";

/** Reads `.env` in local Node environments where `dotenv` is not preloaded. */
function readEnvValue(key: string): string | undefined {
  const fromProcess = process.env[key]?.trim();
  if (fromProcess) {
    return fromProcess;
  }

  try {
    const envPath = resolve(process.cwd(), ".env");
    if (!existsSync(envPath)) {
      return undefined;
    }
    const content = readFileSync(envPath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) {
        continue;
      }
      const eqIndex = line.indexOf("=");
      if (eqIndex <= 0) {
        continue;
      }
      const name = line.slice(0, eqIndex).trim();
      if (name !== key) {
        continue;
      }
      const value = line.slice(eqIndex + 1).trim().replace(/^(['"])(.*)\1$/, "$2");
      return value || undefined;
    }
  } catch {
    // Ignore filesystem errors in restricted serverless runtimes.
  }

  return undefined;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function fetchGoogleAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsignedJwt}.${signature}`,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google OAuth token exchange failed (${response.status}): ${details}`);
  }

  const payload = (await response.json()) as { access_token?: string };
  if (!payload.access_token) {
    throw new Error("Google OAuth response did not include an access_token.");
  }
  return payload.access_token;
}

async function appendViaServiceAccount(
  submission: WaitlistSubmission,
  submittedAt: string,
): Promise<void> {
  let clientEmail = readEnvValue("GOOGLE_CLIENT_EMAIL");
  let privateKey = readEnvValue("GOOGLE_PRIVATE_KEY")?.replace(/\\n/g, "\n").trim();

  const rawJson = readEnvValue("GOOGLE_SERVICE_ACCOUNT_JSON");
  if (rawJson) {
    const parsed = JSON.parse(rawJson) as { client_email?: string; private_key?: string };
    clientEmail = parsed.client_email?.trim() || clientEmail;
    privateKey = parsed.private_key?.replace(/\\n/g, "\n").trim() || privateKey;
  }

  if (!clientEmail || !privateKey) {
    throw new Error("Google service account credentials are incomplete.");
  }

  const sheetId = readEnvValue("GOOGLE_SHEET_ID") || DEFAULT_GOOGLE_SHEET_ID;
  const sheetRange = readEnvValue("GOOGLE_SHEET_RANGE") || "Sheet1!A:E";
  const accessToken = await fetchGoogleAccessToken(clientEmail, privateKey);

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(sheetRange)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      values: [[submittedAt, submission.fullName, submission.email, submission.city, submission.interest]],
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google Sheets API append failed (${response.status}): ${details}`);
  }
}

async function appendViaAppsScript(
  webhookUrl: string,
  submission: WaitlistSubmission,
  submittedAt: string,
): Promise<void> {
  const secret = readEnvValue("GOOGLE_SHEETS_WEBHOOK_SECRET");
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      submittedAt,
      ...submission,
      ...(secret ? { secret } : {}),
    }),
    redirect: "follow",
    signal: AbortSignal.timeout(10000),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Apps Script webhook failed (${response.status}): ${text}`);
  }

  // Google Apps Script JSON endpoints return `{ ok: true }`; surface script-level errors if present.
  try {
    const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    if (parsed.ok === false) {
      throw new Error(parsed.error || "Apps Script rejected the waitlist submission.");
    }
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Apps Script webhook did not return valid JSON. Check deployment access settings.");
    }
    throw error;
  }
}

/** Appends a validated waitlist submission to the configured Google Sheet backend. */
export async function appendWaitlistSubmission(submission: WaitlistSubmission): Promise<void> {
  const submittedAt = new Date().toISOString();
  const webhookUrl = readEnvValue("GOOGLE_SHEETS_WEBHOOK_URL");

  if (webhookUrl) {
    await appendViaAppsScript(webhookUrl, submission, submittedAt);
    return;
  }

  if (
    readEnvValue("GOOGLE_SERVICE_ACCOUNT_JSON") ||
    (readEnvValue("GOOGLE_CLIENT_EMAIL") && readEnvValue("GOOGLE_PRIVATE_KEY"))
  ) {
    await appendViaServiceAccount(submission, submittedAt);
    return;
  }

  throw new Error(
    "Google Sheets connection is not configured. Set GOOGLE_SHEETS_WEBHOOK_URL or service account credentials in .env.",
  );
}

import { createSign } from "node:crypto";
import type { WaitlistSubmission } from "./waitlist";

export const DEFAULT_GOOGLE_SHEET_ID = "1q4_Lpf-36PJeuByKi5Axt7vUDcQL4IsEPA5ZJJpSUHs";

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
  let clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  let privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (rawJson) {
    const parsed = JSON.parse(rawJson) as { client_email?: string; private_key?: string };
    clientEmail = parsed.client_email?.trim() || clientEmail;
    privateKey = parsed.private_key?.replace(/\\n/g, "\n").trim() || privateKey;
  }

  if (!clientEmail || !privateKey) {
    throw new Error("Google service account credentials are incomplete.");
  }

  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() || DEFAULT_GOOGLE_SHEET_ID;
  const sheetRange = process.env.GOOGLE_SHEET_RANGE?.trim() || "Sheet1!A:E";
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
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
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
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    await appendViaAppsScript(webhookUrl, submission, submittedAt);
    return;
  }

  if (
    process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() ||
    (process.env.GOOGLE_CLIENT_EMAIL?.trim() && process.env.GOOGLE_PRIVATE_KEY?.trim())
  ) {
    await appendViaServiceAccount(submission, submittedAt);
    return;
  }

  throw new Error(
    "Google Sheets connection is not configured. Set GOOGLE_SHEETS_WEBHOOK_URL or service account credentials in .env.",
  );
}

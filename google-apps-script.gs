/**
 * Google Apps Script Web App for Kithva Early Access Waitlist
 *
 * Attach this to the "Kithva Early Access" Google Sheet:
 *   https://docs.google.com/spreadsheets/d/1q4_Lpf-36PJeuByKi5Axt7vUDcQL4IsEPA5ZJJpSUHs/edit
 *
 * Steps:
 *   1. Open Extensions -> Apps Script in the sheet.
 *   2. Paste this code and save.
 *   3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   4. Copy the Web app URL into GOOGLE_SHEETS_WEBHOOK_URL in `.env` (and Vercel env vars).
 */

const SHEET_NAME = "Sheet1";
// Optional: set the same string in GOOGLE_SHEETS_WEBHOOK_SECRET in `.env`
const SHARED_SECRET = "";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");

    if (SHARED_SECRET && payload.secret !== SHARED_SECRET) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, error: `Sheet "${SHEET_NAME}" not found.` });
    }

    sheet.appendRow([
      payload.submittedAt || new Date().toISOString(),
      payload.fullName || "",
      payload.email || "",
      payload.city || "",
      payload.interest || "",
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

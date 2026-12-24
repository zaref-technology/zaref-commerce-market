# Save enquiries in a Google Sheet

1. Make a new Google Sheet. Open **Extensions → Apps Script**.
2. Replace everything there with this script and save:

```js
const COLUMNS = ["receivedAt", "need", "name", "phone", "business", "sells", "size", "message", "source"];

function doPost(event) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const lead = JSON.parse(event.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    // A leading apostrophe keeps text such as "+91..." or "=..." from being read as a formula.
    sheet.appendRow(COLUMNS.map((key) => "'" + String(lead[key] || "")));
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
```

3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to *Me* and **Who has access** to *Anyone*. Deploy and copy the web app URL.
4. In Vercel, open the project's **Settings → Environment Variables** and add `LEADS_WEBHOOK_URL` with that URL, for Production.
5. Redeploy, then send a test enquiry from `/contact` and check the sheet.

The website treats an enquiry as saved only when the script answers `ok`, so keep that line. If the script fails, the visitor is asked to send the enquiry on WhatsApp or by email instead.

Keep the URL private: anyone who has it can add rows. To be told about each lead, turn on **Tools → Notification settings** in the sheet.

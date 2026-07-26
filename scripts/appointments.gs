function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById(data.sheetId || 'YOUR_SHEET_ID_HERE');
    var sheet = ss.getSheetByName('Appointments') || ss.insertSheet('Appointments');

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Name', 'Phone', 'Email', 'Date', 'Time Slot', 'Department', 'Message', 'Submitted At']);
    }

    sheet.appendRow([
      data.name || '',
      data.phone || '',
      data.email || '',
      data.date || '',
      data.timeSlot || '',
      data.department || '',
      data.message || '',
      new Date().toISOString()
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
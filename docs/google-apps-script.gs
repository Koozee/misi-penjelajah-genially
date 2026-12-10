/**
 * Google Apps Script untuk menghubungkan game "Misi Rahasia Penjelajah"
 * dengan Google Spreadsheet.
 *
 * Kolom Spreadsheet (Baris 1):
 * | Nama | Nilai Level 1 | Nilai Level 2 | Nilai Level 3 | Total Nilai |
 *
 * Cara pasang:
 * 1. Buka Google Spreadsheet baru.
 * 2. Klik menu: Ekstensi (Extensions) -> Apps Script.
 * 3. Hapus isi default, tempel seluruh kode ini, lalu simpan (Ctrl+S).
 * 4. Klik "Terapkan" (Deploy) -> "Deployment baru" (New deployment).
 * 5. Pilih jenis: "Aplikasi web" (Web app).
 *    - Jalankan sebagai (Execute as): Saya (Me)
 *    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
 * 6. Klik "Terapkan" (Deploy), izinkan akses, lalu salin URL Web App.
 * 7. Tempel URL tersebut ke file .env di root project:
 *    VITE_SPREADSHEET_URL="https://script.google.com/macros/s/.../exec"
 */

const HEADERS = [
  'Nama',
  'Nilai Level 1',
  'Nilai Level 2',
  'Nilai Level 3',
  'Total Nilai',
];

function getTargetSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const isHeaderEmpty = firstRow.every(function (cell) {
    return String(cell).trim() === '';
  });

  if (isHeaderEmpty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }

  return sheet;
}

function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const body = JSON.parse(rawBody);

    const nama = String(body.nama || '').trim();
    const nilaiLevel1 = Number(body.nilaiLevel1) || 0;
    const nilaiLevel2 = Number(body.nilaiLevel2) || 0;
    const nilaiLevel3 = Number(body.nilaiLevel3) || 0;
    const totalNilai =
      body.totalNilai !== undefined && body.totalNilai !== null
        ? Number(body.totalNilai) || 0
        : nilaiLevel1 + nilaiLevel2 + nilaiLevel3;

    if (!nama) {
      return createJsonResponse({
        status: 'error',
        message: 'Kolom Nama wajib diisi.',
      });
    }

    const sheet = getTargetSheet();
    sheet.appendRow([nama, nilaiLevel1, nilaiLevel2, nilaiLevel3, totalNilai]);

    return createJsonResponse({
      status: 'ok',
      data: {
        nama: nama,
        nilaiLevel1: nilaiLevel1,
        nilaiLevel2: nilaiLevel2,
        nilaiLevel3: nilaiLevel3,
        totalNilai: totalNilai,
      },
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: err.message || 'Gagal menyimpan data ke Spreadsheet.',
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  try {
    const sheet = getTargetSheet();
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return createJsonResponse({ status: 'ok', data: [] });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const rows = values
      .filter(function (row) {
        return String(row[0]).trim() !== '';
      })
      .map(function (row) {
        const l1 = Number(row[1]) || 0;
        const l2 = Number(row[2]) || 0;
        const l3 = Number(row[3]) || 0;
        const total = row[4] !== '' && row[4] !== null ? Number(row[4]) || 0 : l1 + l2 + l3;

        return {
          nama: String(row[0]).trim(),
          nilaiLevel1: l1,
          nilaiLevel2: l2,
          nilaiLevel3: l3,
          totalNilai: total,
        };
      })
      .sort(function (a, b) {
        return (
          b.totalNilai - a.totalNilai ||
          b.nilaiLevel3 - a.nilaiLevel3 ||
          b.nilaiLevel2 - a.nilaiLevel2 ||
          b.nilaiLevel1 - a.nilaiLevel1
        );
      });

    return createJsonResponse({ status: 'ok', data: rows });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: err.message || 'Gagal membaca data dari Spreadsheet.',
    });
  }
}

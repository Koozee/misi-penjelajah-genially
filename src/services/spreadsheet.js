const SPREADSHEET_URL = import.meta.env.VITE_SPREADSHEET_URL?.trim() || ''

export function isSpreadsheetConfigured() {
    return Boolean(SPREADSHEET_URL)
}

/**
 * Mengirim hasil nilai pemain ke Google Spreadsheet via Apps Script Web App.
 * Menggunakan Content-Type text/plain agar browser tidak memicu CORS preflight (OPTIONS)
 * yang tidak didukung oleh Google Apps Script.
 *
 * @param {object} payload
 * @param {string} payload.nama
 * @param {number} payload.nilaiLevel1
 * @param {number} payload.nilaiLevel2
 * @param {number} payload.nilaiLevel3
 * @param {number} payload.totalNilai
 */
export async function submitScoreToSpreadsheet({
    nama,
    nilaiLevel1,
    nilaiLevel2,
    nilaiLevel3,
    totalNilai,
}) {
    if (!SPREADSHEET_URL) {
        throw new Error('VITE_SPREADSHEET_URL belum dikonfigurasi di file .env')
    }

    const response = await fetch(SPREADSHEET_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
            nama,
            nilaiLevel1,
            nilaiLevel2,
            nilaiLevel3,
            totalNilai,
        }),
    })

    if (!response.ok) {
        throw new Error(`Gagal mengirim nilai (HTTP ${response.status})`)
    }

    const result = await response.json()
    if (result.status !== 'ok') {
        throw new Error(result.message || 'Spreadsheet menolak data nilai.')
    }

    return result.data
}

/**
 * Mengambil data papan peringkat (diurutkan dari Total Nilai tertinggi) dari Spreadsheet.
 */
export async function fetchLeaderboard() {
    if (!SPREADSHEET_URL) {
        return []
    }

    const response = await fetch(SPREADSHEET_URL, {
        method: 'GET',
        cache: 'no-store',
    })

    if (!response.ok) {
        throw new Error(`Gagal memuat papan peringkat (HTTP ${response.status})`)
    }

    const result = await response.json()
    if (result.status !== 'ok' || !Array.isArray(result.data)) {
        throw new Error(result.message || 'Format data papan peringkat tidak valid.')
    }

    return result.data
}

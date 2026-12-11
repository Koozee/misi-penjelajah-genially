export const POINTS_PER_QUESTION = 10
export const MAX_SCORE_PER_LEVEL = 100
export const MAX_TOTAL_SCORE = 300

export const STORAGE_KEYS = {
    playerName: 'playerName',
    scoreLevel1: 'scoreLevel1',
    scoreLevel2: 'scoreLevel2',
    scoreLevel3: 'scoreLevel3',
    scoreSubmitted: 'scoreSubmitted',
}

function parseScore(rawValue) {
    const num = Number(rawValue)
    return Number.isFinite(num) && num >= 0 ? num : 0
}

export function getPlayerName() {
    return (localStorage.getItem(STORAGE_KEYS.playerName) || '').trim()
}

export function setPlayerName(name) {
    localStorage.setItem(STORAGE_KEYS.playerName, String(name || '').trim())
}

export function getLevelScore(levelNumber) {
    const key = STORAGE_KEYS[`scoreLevel${levelNumber}`]
    if (!key) return 0
    return parseScore(localStorage.getItem(key))
}

export function setLevelScore(levelNumber, score) {
    const key = STORAGE_KEYS[`scoreLevel${levelNumber}`]
    if (!key) return
    localStorage.setItem(key, String(parseScore(score)))
    // Jika pemain mengerjakan ulang level, izinkan submit ulang nilai terbaru
    localStorage.removeItem(STORAGE_KEYS.scoreSubmitted)
}

export function getScoreSummary() {
    const nama = getPlayerName()
    const nilaiLevel1 = getLevelScore(1)
    const nilaiLevel2 = getLevelScore(2)
    const nilaiLevel3 = getLevelScore(3)
    const totalNilai = Math.trunc(((nilaiLevel1 + nilaiLevel2 + nilaiLevel3) / 3) * 100) / 100
    return {
        nama,
        nilaiLevel1,
        nilaiLevel2,
        nilaiLevel3,
        totalNilai,
    }
}

export function isScoreSubmitted() {
    return localStorage.getItem(STORAGE_KEYS.scoreSubmitted) === 'true'
}

export function setScoreSubmitted(submitted) {
    if (submitted) {
        localStorage.setItem(STORAGE_KEYS.scoreSubmitted, 'true')
    } else {
        localStorage.removeItem(STORAGE_KEYS.scoreSubmitted)
    }
}

export function resetMissionScores() {
    localStorage.removeItem(STORAGE_KEYS.scoreLevel1)
    localStorage.removeItem(STORAGE_KEYS.scoreLevel2)
    localStorage.removeItem(STORAGE_KEYS.scoreLevel3)
    localStorage.removeItem(STORAGE_KEYS.scoreSubmitted)
}

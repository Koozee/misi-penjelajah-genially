import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import bgHome from '../assets/img/bg_home.webp'
import Button from '../ui/Button'
import LeaderboardTable from '../components/LeaderboardTable'
import {
    MAX_SCORE_PER_LEVEL,
    MAX_TOTAL_SCORE,
    getScoreSummary,
    isScoreSubmitted,
    resetMissionScores,
    setPlayerName,
    setScoreSubmitted,
} from '../utils/gameStorage'
import {
    fetchLeaderboard,
    isSpreadsheetConfigured,
    submitScoreToSpreadsheet,
} from '../services/spreadsheet'

function StarIcon({ filled, large = false }) {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={large ? 'w-9 h-9 -mt-2' : 'w-7 h-7'}
        >
            <path
                d="M12 2.4l2.92 5.92 6.53.95-4.73 4.61 1.12 6.5L12 17.3l-5.84 3.08 1.12-6.5L2.55 9.27l6.53-.95L12 2.4z"
                fill={filled ? '#fbbf24' : 'none'}
                stroke={filled ? '#fef08a' : 'rgba(255,255,255,0.32)'}
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default function Result() {
    const navigate = useNavigate()
    const configured = isSpreadsheetConfigured()

    const [summary, setSummary] = useState(() => getScoreSummary())
    const [manualName, setManualName] = useState('')
    const [submitStatus, setSubmitStatus] = useState(() => {
        if (!configured) return 'unconfigured'
        if (!getScoreSummary().nama) return 'missing-name'
        return isScoreSubmitted() ? 'saved' : 'submitting'
    })
    const [submitError, setSubmitError] = useState('')
    const [leaderboard, setLeaderboard] = useState(() => ({
        rows: [],
        loading: configured,
        error: '',
    }))

    const submitPromiseRef = useRef(null)

    const loadLeaderboard = async () => {
        if (!configured) return
        setLeaderboard((prev) => ({ ...prev, loading: true, error: '' }))
        try {
            const rows = await fetchLeaderboard()
            setLeaderboard({ rows, loading: false, error: '' })
        } catch (err) {
            setLeaderboard((prev) => ({
                ...prev,
                loading: false,
                error: err.message || 'Gagal memuat papan peringkat.',
            }))
        }
    }

    const sendScore = async (payload) => {
        setSubmitStatus('submitting')
        setSubmitError('')
        try {
            await submitScoreToSpreadsheet(payload)
            setScoreSubmitted(true)
            setSubmitStatus('saved')
            await loadLeaderboard()
        } catch (err) {
            setSubmitStatus('error')
            setSubmitError(err.message || 'Gagal mengirim nilai ke Spreadsheet.')
        }
    }

    useEffect(() => {
        if (!configured) return

        let cancelled = false

        const syncWithSpreadsheet = async () => {
            const shouldSubmit = Boolean(summary.nama) && !isScoreSubmitted()

            if (shouldSubmit) {
                try {
                    if (!submitPromiseRef.current) {
                        submitPromiseRef.current = submitScoreToSpreadsheet(summary)
                    }
                    await submitPromiseRef.current
                    setScoreSubmitted(true)
                    if (!cancelled) {
                        setSubmitStatus('saved')
                    }
                } catch (err) {
                    submitPromiseRef.current = null
                    if (!cancelled) {
                        setSubmitStatus('error')
                        setSubmitError(err.message || 'Gagal mengirim nilai ke Spreadsheet.')
                    }
                }
            }

            try {
                const rows = await fetchLeaderboard()
                if (!cancelled) {
                    setLeaderboard({ rows, loading: false, error: '' })
                }
            } catch (err) {
                if (!cancelled) {
                    setLeaderboard((prev) => ({
                        ...prev,
                        loading: false,
                        error: err.message || 'Gagal memuat papan peringkat.',
                    }))
                }
            }
        }

        syncWithSpreadsheet()

        return () => {
            cancelled = true
        }
    }, [configured, summary])

    const handleManualNameSubmit = (e) => {
        e.preventDefault()
        const trimmed = manualName.trim()
        if (!trimmed) return
        setPlayerName(trimmed)
        submitPromiseRef.current = null
        if (configured) {
            setSubmitStatus('submitting')
            setSubmitError('')
        }
        setSummary((prev) => ({ ...prev, nama: trimmed }))
    }

    const handleRestartMission = () => {
        resetMissionScores()
        navigate('/')
    }

    const percentage = Math.min(
        100,
        Math.max(0, Math.round((summary.totalNilai / MAX_TOTAL_SCORE) * 100))
    )
    const earnedStars =
        percentage >= 80 ? 3 : percentage >= 50 ? 2 : percentage > 0 ? 1 : 0
    const titlePredicate =
        percentage >= 80
            ? 'Penjelajah Ulung'
            : percentage >= 50
              ? 'Penjelajah Tangguh'
              : 'Penjelajah Pemula'

    return (
        <main
            style={{ backgroundImage: `url(${bgHome})` }}
            className="relative w-screen min-h-screen flex items-center justify-center bg-cover bg-center p-4 md:p-8 select-none"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-stone-950/45 backdrop-blur-[2px]"
            />

            <section className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left panel: Hasil Akhir Misi */}
                <div className="lg:col-span-5 rounded-2xl border-4 border-[#6c4422] bg-[#1f3b31]/95 shadow-[0_18px_40px_rgba(0,0,0,0.45)] p-5 md:p-6 text-white flex flex-col justify-between gap-4">
                    <div className="flex flex-col items-center text-center gap-3">
                        <div className="w-full flex items-center gap-3">
                            <span className="h-px flex-1 bg-amber-200/35" aria-hidden="true" />
                            <h1 className="text-base md:text-lg font-extrabold uppercase tracking-[0.16em] text-amber-200">
                                Hasil Akhir Misi
                            </h1>
                            <span className="h-px flex-1 bg-amber-200/35" aria-hidden="true" />
                        </div>

                        {summary.nama ? (
                            <p className="text-sm text-white/75 -mt-1">
                                Penjelajah:{' '}
                                <span className="font-bold text-white">{summary.nama}</span>
                            </p>
                        ) : (
                            <form
                                onSubmit={handleManualNameSubmit}
                                className="w-full flex gap-2 mt-1"
                            >
                                <input
                                    type="text"
                                    value={manualName}
                                    onChange={(e) => setManualName(e.target.value)}
                                    placeholder="Masukkan nama untuk simpan nilai..."
                                    maxLength={30}
                                    className="flex-1 px-3 py-1.5 rounded-lg bg-white/95 text-stone-900 text-sm font-semibold focus:outline-none select-text"
                                />
                                <Button type="submit" size="sm">
                                    Simpan
                                </Button>
                            </form>
                        )}

                        <div className="flex flex-col items-center gap-1 mt-1">
                            <div
                                className="flex items-center justify-center gap-2"
                                aria-label={`${earnedStars} dari 3 bintang`}
                            >
                                <StarIcon filled={earnedStars >= 1} />
                                <StarIcon filled={earnedStars >= 2} large />
                                <StarIcon filled={earnedStars >= 3} />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200/90">
                                {titlePredicate}
                            </span>
                        </div>

                        <div className="w-full border-y border-dashed border-amber-200/35 py-3 flex flex-col items-center gap-2.5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">
                                Total Nilai
                            </p>
                            <div className="flex items-baseline gap-1.5 leading-none">
                                <span className="text-6xl font-black tabular-nums tracking-tight text-amber-300">
                                    {summary.totalNilai}
                                </span>
                                <span className="text-xl font-bold tabular-nums text-white/50">
                                    / {MAX_TOTAL_SCORE}
                                </span>
                            </div>

                            <div className="w-full max-w-xs h-2 rounded-full bg-white/15 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-amber-300 transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>

                            <div className="w-full grid grid-cols-3 divide-x divide-white/20 pt-2">
                                <div className="px-2">
                                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                                        Level 1
                                    </p>
                                    <p className="text-lg font-extrabold tabular-nums text-white">
                                        {summary.nilaiLevel1}
                                        <span className="text-xs font-semibold text-white/45">
                                            /{MAX_SCORE_PER_LEVEL}
                                        </span>
                                    </p>
                                </div>
                                <div className="px-2">
                                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                                        Level 2
                                    </p>
                                    <p className="text-lg font-extrabold tabular-nums text-white">
                                        {summary.nilaiLevel2}
                                        <span className="text-xs font-semibold text-white/45">
                                            /{MAX_SCORE_PER_LEVEL}
                                        </span>
                                    </p>
                                </div>
                                <div className="px-2">
                                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                                        Level 3
                                    </p>
                                    <p className="text-lg font-extrabold tabular-nums text-white">
                                        {summary.nilaiLevel3}
                                        <span className="text-xs font-semibold text-white/45">
                                            /{MAX_SCORE_PER_LEVEL}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs md:text-sm leading-relaxed text-white/85">
                            Selamat! Kamu resmi menjadi{' '}
                            <strong className="text-amber-200">
                                Penjelajah Keanekaragaman Hayati Indonesia
                            </strong>
                            . Terus belajar dan jaga alam Indonesia.
                        </p>
                    </div>

                    {/* Spreadsheet sync status + restart */}
                    <div className="flex flex-col gap-3">
                        {submitStatus === 'submitting' && (
                            <p className="text-xs text-center font-semibold text-amber-200 bg-black/25 border border-amber-300/30 rounded-xl px-3 py-2">
                                Menyimpan nilai ke Spreadsheet...
                            </p>
                        )}
                        {submitStatus === 'saved' && (
                            <p className="text-xs text-center font-semibold text-emerald-200 bg-emerald-950/60 border border-emerald-400/40 rounded-xl px-3 py-2">
                                Nilai tersimpan otomatis ke Spreadsheet.
                            </p>
                        )}
                        {submitStatus === 'error' && (
                            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-rose-200 bg-rose-950/60 border border-rose-400/40 rounded-xl px-3 py-2">
                                <span className="truncate">{submitError}</span>
                                <Button
                                    size="sm"
                                    onClick={() => {
                                        submitPromiseRef.current = null
                                        sendScore(summary)
                                    }}
                                    className="shrink-0"
                                >
                                    Kirim Ulang
                                </Button>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-2.5">
                            <Button
                                variant="secondary"
                                onClick={() => navigate('/rank')}
                                className="w-full"
                            >
                                Lihat Peringkat
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleRestartMission}
                                className="w-full"
                            >
                                Ulangi Misi
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Right panel: Papan Peringkat */}
                <div className="lg:col-span-7 rounded-2xl border-4 border-[#6c4422] bg-[#1f3b31]/95 shadow-[0_18px_40px_rgba(0,0,0,0.45)] p-5 md:p-6 text-white">
                    <LeaderboardTable
                        rows={leaderboard.rows}
                        loading={leaderboard.loading}
                        error={leaderboard.error}
                        configured={configured}
                        currentPlayerName={summary.nama}
                        currentTotalScore={summary.totalNilai}
                        onRefresh={loadLeaderboard}
                    />
                </div>
            </section>
        </main>
    )
}

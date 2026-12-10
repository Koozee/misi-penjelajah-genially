import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import bgHome from '../assets/img/bg_home.webp'
import Button from '../ui/Button'
import LeaderboardTable from '../components/LeaderboardTable'
import { MAX_TOTAL_SCORE, getScoreSummary } from '../utils/gameStorage'
import { fetchLeaderboard, isSpreadsheetConfigured } from '../services/spreadsheet'

function MedalIcon({ rank }) {
    const palette =
        rank === 1
            ? { outer: '#fbbf24', inner: '#fef08a', text: '#451a03' }
            : rank === 2
              ? { outer: '#e7e5e4', inner: '#fafaf9', text: '#292524' }
              : { outer: '#b45309', inner: '#fde68a', text: '#fffbeb' }

    return (
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
            <circle
                cx="20"
                cy="20"
                r="17"
                fill={palette.outer}
                stroke={palette.inner}
                strokeWidth="2.5"
            />
            <text
                x="20"
                y="25.5"
                textAnchor="middle"
                fill={palette.text}
                fontSize="16"
                fontWeight="900"
                fontFamily="system-ui, sans-serif"
            >
                {rank}
            </text>
        </svg>
    )
}

function PodiumCard({ entry, rank }) {
    const isFirst = rank === 1
    const accent =
        rank === 1
            ? 'border-amber-300/70 bg-amber-400/15'
            : rank === 2
              ? 'border-stone-200/45 bg-white/8'
              : 'border-amber-600/55 bg-amber-900/20'

    const badgeStyle =
        rank === 1
            ? 'bg-amber-400 text-stone-950'
            : rank === 2
              ? 'bg-stone-200 text-stone-900'
              : 'bg-amber-700 text-amber-50'

    return (
        <div
            className={`rounded-2xl border-2 px-4 py-4 flex flex-col items-center text-center gap-2 transition ${accent} ${
                isFirst ? 'md:-translate-y-2 shadow-[0_12px_28px_rgba(0,0,0,0.3)]' : ''
            }`}
        >
            <MedalIcon rank={rank} />
            <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${badgeStyle}`}
            >
                Juara {rank}
            </span>
            <p className="text-sm md:text-base font-extrabold text-white truncate max-w-full">
                {entry.nama}
            </p>
            <div className="flex items-baseline gap-1 leading-none">
                <span className="text-3xl font-black tabular-nums text-amber-300">
                    {entry.totalNilai}
                </span>
                <span className="text-xs font-bold tabular-nums text-white/55">
                    / {MAX_TOTAL_SCORE}
                </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tabular-nums text-white/70">
                <span>L1: {entry.nilaiLevel1}</span>
                <span aria-hidden="true">·</span>
                <span>L2: {entry.nilaiLevel2}</span>
                <span aria-hidden="true">·</span>
                <span>L3: {entry.nilaiLevel3}</span>
            </div>
        </div>
    )
}

export default function Rank() {
    const navigate = useNavigate()
    const configured = isSpreadsheetConfigured()
    const currentPlayer = getScoreSummary()

    const [searchQuery, setSearchQuery] = useState('')
    const [leaderboard, setLeaderboard] = useState(() => ({
        rows: [],
        loading: configured,
        error: '',
    }))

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

    useEffect(() => {
        if (!configured) return

        let cancelled = false

        const fetchInitial = async () => {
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

        fetchInitial()

        return () => {
            cancelled = true
        }
    }, [configured])

    const rankedRows = leaderboard.rows.map((row, idx) => ({
        ...row,
        rank: idx + 1,
    }))
    const trimmedQuery = searchQuery.trim().toLowerCase()
    const filteredRows = trimmedQuery
        ? rankedRows.filter((row) =>
              row.nama.toLowerCase().includes(trimmedQuery)
          )
        : rankedRows

    const topThree = leaderboard.rows.slice(0, 3)
    const podiumOrder =
        topThree.length === 3
            ? [
                  { entry: topThree[1], rank: 2 },
                  { entry: topThree[0], rank: 1 },
                  { entry: topThree[2], rank: 3 },
              ]
            : topThree.map((entry, idx) => ({ entry, rank: idx + 1 }))

    return (
        <main
            style={{ backgroundImage: `url(${bgHome})` }}
            className="relative w-screen min-h-screen flex flex-col items-center bg-cover bg-center p-4 md:p-8 select-none"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-stone-950/45 backdrop-blur-[2px]"
            />

            <section className="relative z-10 w-full max-w-5xl rounded-2xl border-4 border-[#6c4422] bg-[#1f3b31]/95 shadow-[0_18px_40px_rgba(0,0,0,0.45)] p-5 md:p-7 text-white flex flex-col gap-5">
                {/* Header bar */}
                <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-amber-200/35">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200/80">
                            Misi Rahasia Penjelajah
                        </p>
                        <h1 className="text-xl md:text-2xl font-extrabold uppercase tracking-[0.12em] text-amber-200">
                            Papan Peringkat
                        </h1>
                    </div>

                    <div className="flex items-center gap-2.5">
                        {configured && (
                            <Button
                                variant="secondary"
                                size="sm"
                                disabled={leaderboard.loading}
                                onClick={loadLeaderboard}
                                className="inline-flex items-center gap-1.5"
                            >
                                <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className={`w-3.5 h-3.5 ${leaderboard.loading ? 'animate-spin' : ''}`}
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M16.5 10a6.5 6.5 0 11-1.9-4.6M16.5 3.5v3.5h-3.5"
                                    />
                                </svg>
                                Muat Ulang
                            </Button>
                        )}
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => navigate('/')}
                        >
                            Mulai Misi Dari Awal
                        </Button>
                    </div>
                </header>

                {/* Top 3 Podium */}
                {!trimmedQuery && topThree.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 pt-1 items-end">
                        {podiumOrder.map(({ entry, rank }) => (
                            <PodiumCard
                                key={`${entry.nama}-${rank}`}
                                entry={entry}
                                rank={rank}
                            />
                        ))}
                    </div>
                )}

                {/* Search + count toolbar */}
                {configured && leaderboard.rows.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                            Total Penjelajah:{' '}
                            <span className="text-amber-200 font-extrabold tabular-nums">
                                {leaderboard.rows.length}
                            </span>
                        </p>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari nama penjelajah..."
                            className="w-full sm:w-64 px-3.5 py-1.5 rounded-xl bg-black/25 border border-white/20 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-amber-300 select-text"
                        />
                    </div>
                )}

                {/* Rankings table */}
                <LeaderboardTable
                    rows={filteredRows}
                    loading={leaderboard.loading}
                    error={leaderboard.error}
                    configured={configured}
                    currentPlayerName={currentPlayer.nama}
                    currentTotalScore={currentPlayer.totalNilai}
                    onRefresh={loadLeaderboard}
                    showHeader={false}
                    maxHeightClass="max-h-[46vh]"
                />
            </section>
        </main>
    )
}

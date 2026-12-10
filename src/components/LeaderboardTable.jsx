function RankBadge({ rank }) {
    if (rank === 1) {
        return (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-400 text-stone-950">
                Juara 1
            </span>
        )
    }

    if (rank === 2) {
        return (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-stone-200 text-stone-900">
                Juara 2
            </span>
        )
    }

    if (rank === 3) {
        return (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-700 text-amber-50">
                Juara 3
            </span>
        )
    }

    return (
        <span className="inline-block px-2 text-xs font-bold tabular-nums text-white/65">
            #{rank}
        </span>
    )
}

export default function LeaderboardTable({
    rows,
    loading,
    error,
    configured,
    currentPlayerName,
    currentTotalScore,
    onRefresh,
    showHeader = true,
    maxHeightClass = 'max-h-[54vh]',
}) {
    return (
        <div className="h-full flex flex-col">
            {showHeader && (
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-dashed border-amber-200/35">
                    <div>
                        <h2 className="text-base md:text-lg font-extrabold uppercase tracking-[0.14em] text-amber-200">
                            Papan Peringkat
                        </h2>
                        <p className="text-xs text-white/65">
                            Diurutkan dari total nilai tertinggi di Spreadsheet
                        </p>
                    </div>

                    {configured && onRefresh && (
                        <button
                            type="button"
                            disabled={loading}
                            onClick={onRefresh}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-xs font-bold text-white transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16.5 10a6.5 6.5 0 11-1.9-4.6M16.5 3.5v3.5h-3.5"
                                />
                            </svg>
                            Muat Ulang
                        </button>
                    )}
                </div>
            )}

            <div className={`flex-1 ${showHeader ? 'mt-3' : ''} overflow-y-auto ${maxHeightClass} pr-1`}>
                {!configured ? (
                    <div className="h-full min-h-48 flex flex-col items-center justify-center text-center px-4 gap-2 text-white/70">
                        <p className="text-sm font-semibold text-amber-200">
                            Spreadsheet Belum Terhubung
                        </p>
                        <p className="text-xs max-w-sm leading-relaxed">
                            Isi <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">VITE_SPREADSHEET_URL</code> pada file <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">.env</code> untuk menyimpan nilai dan menampilkan papan peringkat langsung.
                        </p>
                    </div>
                ) : loading && rows.length === 0 ? (
                    <div className="h-full min-h-48 flex items-center justify-center text-sm text-white/70">
                        Memuat papan peringkat...
                    </div>
                ) : error ? (
                    <div className="h-full min-h-48 flex flex-col items-center justify-center text-center px-4 gap-2">
                        <p className="text-sm font-semibold text-rose-300">{error}</p>
                        {onRefresh && (
                            <button
                                type="button"
                                onClick={onRefresh}
                                className="px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold text-xs transition cursor-pointer"
                            >
                                Coba Lagi
                            </button>
                        )}
                    </div>
                ) : rows.length === 0 ? (
                    <div className="h-full min-h-48 flex items-center justify-center text-sm text-white/70">
                        Belum ada data nilai di Spreadsheet.
                    </div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-[#1f3b31] z-10">
                            <tr className="border-b border-white/20 text-[11px] uppercase tracking-wider text-white/60">
                                <th className="py-2 pr-2 font-bold">Peringkat</th>
                                <th className="py-2 px-2 font-bold">Nama</th>
                                <th className="py-2 px-1.5 text-center font-bold">L1</th>
                                <th className="py-2 px-1.5 text-center font-bold">L2</th>
                                <th className="py-2 px-1.5 text-center font-bold">L3</th>
                                <th className="py-2 pl-2 text-right font-bold">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-xs md:text-sm">
                            {rows.map((entry, idx) => {
                                const rank = entry.rank ?? idx + 1
                                const isCurrentPlayer =
                                    currentPlayerName &&
                                    entry.nama.toLowerCase() === currentPlayerName.toLowerCase() &&
                                    entry.totalNilai === currentTotalScore

                                return (
                                    <tr
                                        key={`${entry.nama}-${entry.totalNilai}-${idx}`}
                                        className={
                                            isCurrentPlayer
                                                ? 'bg-amber-300/15 text-amber-100'
                                                : 'text-white/90 hover:bg-white/5'
                                        }
                                    >
                                        <td className="py-2.5 pr-2 whitespace-nowrap">
                                            <RankBadge rank={rank} />
                                        </td>
                                        <td className="py-2.5 px-2 font-semibold truncate max-w-36">
                                            {entry.nama}
                                        </td>
                                        <td className="py-2.5 px-1.5 text-center tabular-nums text-white/75">
                                            {entry.nilaiLevel1}
                                        </td>
                                        <td className="py-2.5 px-1.5 text-center tabular-nums text-white/75">
                                            {entry.nilaiLevel2}
                                        </td>
                                        <td className="py-2.5 px-1.5 text-center tabular-nums text-white/75">
                                            {entry.nilaiLevel3}
                                        </td>
                                        <td className="py-2.5 pl-2 text-right font-extrabold tabular-nums text-amber-300">
                                            {entry.totalNilai}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

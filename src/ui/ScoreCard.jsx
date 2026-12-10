function StarIcon({ filled, large = false }) {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`${large ? 'w-10 h-10 -mt-2' : 'w-8 h-8'} transition-transform duration-300`}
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

export default function ScoreCard({
    label,
    score,
    maxScore = 100,
    pointsPerQuestion = 10,
    showStars = false,
}) {
    const safeMax = maxScore > 0 ? maxScore : 100
    const percentage = Math.min(100, Math.max(0, Math.round((score / safeMax) * 100)))
    const totalQuestions = Math.round(safeMax / pointsPerQuestion)
    const correctCount = Math.round(score / pointsPerQuestion)
    const wrongCount = Math.max(0, totalQuestions - correctCount)

    const earnedStars =
        percentage >= 80 ? 3 : percentage >= 50 ? 2 : percentage > 0 ? 1 : 0

    const rankText =
        percentage >= 80
            ? 'Sangat Baik'
            : percentage >= 50
              ? 'Cukup Baik'
              : 'Perlu Berlatih Lagi'

    return (
        <div className="w-full max-w-md flex flex-col items-center gap-3">
            {showStars && (
                <div className="flex flex-col items-center gap-1">
                    <div
                        className="flex items-center justify-center gap-2"
                        aria-label={`${earnedStars} dari 3 bintang`}
                    >
                        <StarIcon filled={earnedStars >= 1} />
                        <StarIcon filled={earnedStars >= 2} large />
                        <StarIcon filled={earnedStars >= 3} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200/90">
                        {rankText}
                    </span>
                </div>
            )}

            <div className="w-full border-y border-dashed border-amber-200/35 py-3 flex flex-col items-center gap-2.5">
                {label && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">
                        {label}
                    </p>
                )}

                <div className="flex items-baseline justify-center gap-1.5 leading-none">
                    <span className="text-6xl font-black tabular-nums tracking-tight text-amber-300 drop-shadow-[0_2px_0_rgba(0,0,0,0.28)]">
                        {score}
                    </span>
                    <span className="text-xl font-bold tabular-nums text-white/50">
                        / {safeMax}
                    </span>
                </div>

                {/* Progress bar */}
                <div className="w-full max-w-xs h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-amber-300 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

                {/* Stat breakdown */}
                <div className="w-full max-w-xs grid grid-cols-2 divide-x divide-white/20 pt-1 text-center">
                    <div className="px-2">
                        <p className="text-[11px] uppercase tracking-wider text-white/55">Benar</p>
                        <p className="text-base font-extrabold tabular-nums text-emerald-300">
                            {correctCount}
                        </p>
                    </div>
                    <div className="px-2">
                        <p className="text-[11px] uppercase tracking-wider text-white/55">Salah</p>
                        <p className="text-base font-extrabold tabular-nums text-rose-300">
                            {wrongCount}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

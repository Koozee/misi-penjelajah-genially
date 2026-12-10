export default function ScoreCard({ label, score, maxScore }) {
    return (
        <div className="px-8 py-4 rounded-2xl bg-black/30 border border-white/20">
            <p className="text-sm uppercase tracking-wider text-white/75">{label}</p>
            <p className="text-5xl font-extrabold text-amber-300">
                {score}
                {maxScore !== undefined && (
                    <span className="text-xl font-semibold text-white/70"> / {maxScore}</span>
                )}
            </p>
        </div>
    )
}

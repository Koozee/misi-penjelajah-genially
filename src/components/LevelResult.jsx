import Button from '../ui/Button'
import ScoreCard from '../ui/ScoreCard'

export default function LevelResult({
    levelNumber,
    score,
    maxScore,
    closingMessage,
    nextLabel,
    onRestart,
    onNext,
}) {
    return (
        <div className="flex flex-col items-center justify-center text-center gap-4 py-8">
            <h2 className="text-2xl font-bold text-amber-300">
                Level {levelNumber} Selesai! 🎉
            </h2>
            <p className="text-base text-white/90">
                Kamu telah menyelesaikan Level {levelNumber}! Berikut skor yang kamu dapatkan:
            </p>
            <ScoreCard
                label={`Skor Level ${levelNumber}`}
                score={score}
                maxScore={maxScore}
            />
            {closingMessage && (
                <p className="text-sm text-white/85">{closingMessage}</p>
            )}
            <div className="flex gap-3 mt-2">
                {onRestart && (
                    <Button variant="secondary" onClick={onRestart}>
                        Ulangi Level {levelNumber}
                    </Button>
                )}
                {onNext && (
                    <Button variant="primary" onClick={onNext} className="px-6">
                        {nextLabel || `Lanjut ke Level ${levelNumber + 1} →`}
                    </Button>
                )}
            </div>
        </div>
    )
}

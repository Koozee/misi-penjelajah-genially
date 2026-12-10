import Button from '../ui/Button'
import ScoreCard from '../ui/ScoreCard'
import WoodenSignButton from '../ui/WoodenSignButton'

export default function LevelResult({
    levelNumber,
    score,
    maxScore,
    closingMessage,
    nextLabel,
    nextSignImage,
    onNext,
}) {
    const playerName = localStorage.getItem('playerName')

    return (
        <div className="flex flex-col items-center justify-center text-center gap-3 py-1 px-2">
            {/* Chalkboard title rule */}
            <div className="w-full max-w-md flex items-center gap-3">
                <span className="h-px flex-1 bg-amber-200/35" aria-hidden="true" />
                <h2 className="text-lg md:text-xl font-extrabold uppercase tracking-[0.16em] text-amber-200">
                    Level {levelNumber} Selesai
                </h2>
                <span className="h-px flex-1 bg-amber-200/35" aria-hidden="true" />
            </div>

            {playerName && (
                <p className="text-xs md:text-sm font-medium text-white/75 -mt-1">
                    Penjelajah: <span className="font-bold text-white">{playerName}</span>
                </p>
            )}

            <ScoreCard
                label={`Skor Level ${levelNumber}`}
                score={score}
                maxScore={maxScore}
                showStars
            />

            {closingMessage && (
                <p className="max-w-md text-xs md:text-sm leading-relaxed text-white/85">
                    {closingMessage}
                </p>
            )}

            {onNext && nextSignImage && (
                <div className="fixed z-1000 right-8 -bottom-12 animate-bubble-pop">
                    <WoodenSignButton
                        src={nextSignImage}
                        alt={nextLabel || `Lanjut ke Level ${levelNumber + 1}`}
                        onClick={onNext}
                        imgClassName="w-56 md:w-72"
                    />
                </div>
            )}

            {onNext && !nextSignImage && (
                <div className="mt-1">
                    <Button variant="primary" onClick={onNext} className="px-7">
                        {nextLabel || 'Lihat Hasil Akhir'}
                    </Button>
                </div>
            )}
        </div>
    )
}

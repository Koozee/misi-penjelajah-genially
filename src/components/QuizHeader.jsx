export default function QuizHeader({ current, total, score }) {
    return (
        <div className="flex items-center justify-between text-sm font-semibold text-amber-200">
            <span>Soal {current} / {total}</span>
            <span>Skor: {score}</span>
        </div>
    )
}

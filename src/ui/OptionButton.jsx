const STATE_STYLES = {
    idle: 'bg-white/10 hover:bg-white/20 border-white/30 text-white cursor-pointer',
    correct: 'bg-emerald-600/90 border-emerald-300 text-white cursor-default',
    wrong: 'bg-rose-600/90 border-rose-300 text-white cursor-default',
    muted: 'bg-rose-600/90 border-rose-300 text-white cursor-default',
}

function StatusIcon({ state }) {
    if (state === 'correct') {
        return (
            <span
                aria-label="Jawaban benar"
                className="ml-auto w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center shrink-0"
            >
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                </svg>
            </span>
        )
    }

    if (state === 'wrong' || state === 'muted') {
        return (
            <span
                aria-label="Jawaban salah"
                className="ml-auto w-6 h-6 rounded-full bg-rose-300 text-rose-950 flex items-center justify-center shrink-0"
            >
                <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
                </svg>
            </span>
        )
    }

    return <span aria-hidden="true" className="ml-auto w-6 h-6 shrink-0" />
}

export default function OptionButton({
    label,
    text,
    state = 'idle',
    disabled = false,
    onClick,
}) {
    const isLongText = typeof text === 'string' && text.length > 35

    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`flex items-center gap-2.5 min-h-12 px-4 py-2 rounded-xl border text-left font-medium leading-snug transition ${
                isLongText ? 'text-xs md:text-sm' : 'text-sm md:text-base'
            } ${STATE_STYLES[state]}`}
        >
            <span className="w-7 h-7 rounded-lg bg-black/25 flex items-center justify-center font-bold text-xs shrink-0">
                {label}
            </span>
            <span className="flex-1">{text}</span>
            <StatusIcon state={state} />
        </button>
    )
}

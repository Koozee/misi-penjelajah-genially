import Button from './Button'

export default function FeedbackBanner({
    isCorrect,
    children,
    actionLabel,
    onAction,
}) {
    const toneClass = isCorrect
        ? 'bg-emerald-900/70 border-emerald-400/60'
        : 'bg-rose-900/70 border-rose-400/60'

    return (
        <div className={`flex items-center justify-between gap-4 px-4 py-2 rounded-xl border ${toneClass}`}>
            <p className="text-sm leading-snug">{children}</p>
            {actionLabel && onAction && (
                <Button
                    variant="primary"
                    size="sm"
                    onClick={onAction}
                    className="shrink-0"
                >
                    {actionLabel}
                </Button>
            )}
        </div>
    )
}

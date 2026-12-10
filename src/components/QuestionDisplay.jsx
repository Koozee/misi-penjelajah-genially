export default function QuestionDisplay({
    question,
    imageSrc,
    imageAlt = 'Ilustrasi soal',
    className = 'h-48',
    textClassName = 'text-lg',
}) {
    return (
        <div className={`flex items-start gap-4 overflow-y-auto pr-1 ${className}`}>
            {imageSrc && (
                <img
                    draggable={false}
                    src={imageSrc}
                    alt={imageAlt}
                    className="w-44 h-36 object-cover rounded-xl border-2 border-white/30 shrink-0 bg-black/20"
                />
            )}
            <p className={`text-white leading-snug whitespace-pre-line ${textClassName}`}>
                {question}
            </p>
        </div>
    )
}

export default function QuestionDisplay({ question, imageSrc, imageAlt = 'Ilustrasi soal' }) {
    return (
        <div className="flex items-start gap-4 h-44 overflow-y-auto pr-1">
            {imageSrc && (
                <img
                    draggable={false}
                    src={imageSrc}
                    alt={imageAlt}
                    className="w-44 h-36 object-cover rounded-xl border-2 border-white/30 shrink-0 bg-black/20"
                />
            )}
            <p className="text-white text-sm md:text-lg leading-snug whitespace-pre-line">
                {question}
            </p>
        </div>
    )
}

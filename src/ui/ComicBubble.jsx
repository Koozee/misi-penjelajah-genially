const MOOD_FILLS = {
    neutral: '#ffffff',
    thinking: '#ffffff',
    happy: '#ecfdf5',
    sad: '#fff1f2',
}

/**
 * @param {object} props
 * @param {string} props.message
 * @param {'neutral' | 'thinking' | 'happy' | 'sad'} [props.mood='neutral']
 * @param {'bottom-right' | 'bottom-left'} [props.tailPosition='bottom-right']
 * @param {string} [props.className='']
 */
export default function ComicBubble({
    message,
    mood = 'neutral',
    tailPosition = 'bottom-right',
    className = '',
}) {
    if (!message) return null

    const fill = MOOD_FILLS[mood] ?? '#ffffff'
    const isLong = typeof message === 'string' && message.length > 55
    const tailPath =
        tailPosition === 'bottom-left'
            ? 'M105 142 C92 162, 68 176, 48 184 C60 166, 68 150, 72 134 Z'
            : 'M155 142 C168 162, 192 176, 212 184 C200 166, 192 150, 188 134 Z'

    return (
        <div
            key={`${mood}-${tailPosition}-${message}`}
            className={`relative w-64 md:w-76 h-48 md:h-54 flex items-center justify-center animate-bubble-pop ${className}`}
        >
            <svg
                viewBox="0 0 260 190"
                className="absolute inset-0 w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
                aria-hidden="true"
            >
                <ellipse cx="130" cy="82" rx="122" ry="74" fill={fill} />
                <path d={tailPath} fill={fill} />
            </svg>

            <p
                className={`relative z-10 px-10 pb-8 pt-2 text-stone-900 font-extrabold leading-snug text-left whitespace-pre-line text-lg`}
            >
                {message}
            </p>
        </div>
    )
}

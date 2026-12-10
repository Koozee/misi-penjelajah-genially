export default function WoodenSignButton({
    src,
    alt = 'Papan Level',
    onClick,
    className = '',
    imgClassName = 'w-64 md:w-80',
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`block bg-transparent border-0 p-0 cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none ${className}`}
        >
            <img
                draggable={false}
                src={src}
                alt={alt}
                className={`${imgClassName} h-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]`}
            />
        </button>
    )
}

const VARIANT_STYLES = {
    primary: 'bg-amber-400 hover:bg-amber-300 text-stone-900 font-bold border-transparent',
    secondary: 'bg-white/15 hover:bg-white/25 text-white font-semibold border-white/30',
}

const SIZE_STYLES = {
    sm: 'px-4 py-2 rounded-lg text-sm',
    md: 'px-5 py-2.5 rounded-xl text-sm md:text-base',
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    type = 'button',
    ...props
}) {
    return (
        <button
            type={type}
            className={`border transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

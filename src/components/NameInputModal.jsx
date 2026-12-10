import { useEffect, useRef, useState } from 'react'

export default function NameInputModal({
    isOpen,
    initialName = '',
    onSubmit,
    onClose,
}) {
    const [nameInput, setNameInput] = useState(initialName)
    const [error, setError] = useState('')
    const inputRef = useRef(null)

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus()
        }
    }, [isOpen])

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmed = nameInput.trim()
        if (!trimmed) {
            setError('Nama tidak boleh kosong ya!')
            inputRef.current?.focus()
            return
        }
        setError('')
        onSubmit(trimmed)
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="name-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
        >
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-3xl bg-white border-4 border-[#b5c445] shadow-2xl p-6 md:p-7 flex flex-col gap-4 animate-bubble-pop"
            >
                <div className="text-center">
                    <span className="text-4xl" aria-hidden="true">🧭</span>
                    <h2
                        id="name-modal-title"
                        className="mt-1 text-xl md:text-2xl font-extrabold text-stone-900"
                    >
                        Masukkan Nama Penjelajah
                    </h2>
                    <p className="mt-1 text-sm text-stone-500 font-medium">
                        Namamu akan disimpan untuk misi petualangan ini.
                    </p>
                </div>

                <div className="flex flex-col gap-1.5">
                    <input
                        ref={inputRef}
                        type="text"
                        value={nameInput}
                        onChange={(e) => {
                            setNameInput(e.target.value)
                            if (error) setError('')
                        }}
                        placeholder="Ketik nama kamu di sini..."
                        autoFocus
                        maxLength={30}
                        className="w-full px-4 py-3 rounded-2xl bg-stone-100 text-stone-900 placeholder:text-stone-400 font-bold text-base border-2 border-stone-200 focus:outline-none focus:border-[#b5c445] focus:bg-white transition select-text"
                    />
                    {error && (
                        <p className="text-xs font-bold text-rose-600 pl-1">
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-end gap-2.5 mt-1">
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 font-bold text-sm md:text-base transition cursor-pointer"
                        >
                            Batal
                        </button>
                    )}
                    <button
                        type="submit"
                        className="flex-1 px-6 py-2.5 rounded-xl bg-[#b5c445] hover:bg-[#a6b538] active:scale-95 text-white font-extrabold text-base md:text-lg shadow-md transition cursor-pointer"
                    >
                        Simpan &amp; Lanjut
                    </button>
                </div>
            </form>
        </div>
    )
}

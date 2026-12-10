import { useState } from 'react'
import { useNavigate } from 'react-router'
import bgHome from '../assets/img/bg_home.webp'
import boyReady from '../assets/img/boy_ready.webp'
import girlReady from '../assets/img/girl_ready.webp'
import signLevel1 from '../assets/img/sign_level_1.webp'
import ComicBubble from '../ui/ComicBubble'
import WoodenSignButton from '../ui/WoodenSignButton'
import NameInputModal from '../components/NameInputModal'
import {
    getPlayerName,
    resetMissionScores,
    setPlayerName as savePlayerName,
} from '../utils/gameStorage'

export default function Home() {
    const navigate = useNavigate()
    const [playerName, setPlayerName] = useState(() => getPlayerName())
    const [step, setStep] = useState(0)
    const [isNameModalOpen, setIsNameModalOpen] = useState(false)

    const handleSaveName = (name) => {
        savePlayerName(name)
        setPlayerName(name)
        setIsNameModalOpen(false)
        if (step === 0) {
            setStep(1)
        }
    }

    const handleNext = () => {
        if (step === 0) {
            setIsNameModalOpen(true)
            return
        }
        if (step < 4) {
            setStep((prev) => prev + 1)
        }
    }

    const handleEnterLevelOne = () => {
        if (step === 0) {
            setIsNameModalOpen(true)
            return
        }
        resetMissionScores()
        navigate('/level-one')
    }

    // Boy bubble messages per step
    let boyMessage = ''
    if (step === 0) {
        boyMessage = 'Sebelum memulai isi nama kamu terlebih dahulu ya!'
    } else if (step === 2) {
        boyMessage = 'Fokus...\ntantangan akan segera dimulai!'
    } else if (step === 4) {
        boyMessage = 'Tekan papan kayu level 1 untuk masuk ke level 1 jika kamu sudah siap!'
    }

    // Girl bubble messages per step
    let girlMessage = ''
    if (step === 1) {
        girlMessage = `Bagus sekali ${playerName} kamu adalah penjelajah pemberani.`
    } else if (step === 3) {
        girlMessage = 'Perhatikan soal dengan teliti dan pilih jawaban yang tepat!'
    }

    return (
        <main
            style={{ backgroundImage: `url(${bgHome})` }}
            className="relative w-screen h-screen bg-cover bg-center overflow-hidden select-none"
        >
            {/* Boy bubble (upper-left above Boy) */}
            <div className="absolute z-20 left-[6%] md:left-[10%] top-[10%]">
                <ComicBubble message={boyMessage} tailPosition="bottom-right" />
            </div>

            {/* Girl bubble (upper-center-right above Girl) */}
            <div className="absolute z-20 left-[48%] md:left-[65%] top-[10%]">
                <ComicBubble message={girlMessage} tailPosition="bottom-left" />
            </div>

            {/* Boy & Girl characters standing side by side near center */}
            <div className="absolute inset-x-0 bottom-2 z-10 flex items-end justify-center pointer-events-none">
                <img
                    draggable={false}
                    src={boyReady}
                    alt="boy_ready"
                    className={`h-[56vh] md:h-[64vh] w-auto object-contain transition duration-300 ${
                        boyMessage && !girlMessage ? 'scale-[1.03]' : ''
                    }`}
                />
                <img
                    draggable={false}
                    src={girlReady}
                    alt="girl_ready"
                    className={`h-[54vh] md:h-[62vh] w-auto object-contain transition duration-300 ${
                        girlMessage ? 'scale-[1.03]' : ''
                    }`}
                />
            </div>

            {/* Bottom-center action area */}
            <div className="absolute z-30 bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                {step <= 3 && (
                    <button
                        type="button"
                        onClick={handleNext}
                        className="min-w-52 px-10 py-2.5 rounded-2xl bg-[#b5c445] hover:bg-[#a6b538] active:scale-95 text-white font-extrabold text-xl md:text-2xl border-[3px] border-white shadow-xl transition cursor-pointer animate-bubble-pop"
                    >
                        Lanjut
                    </button>
                )}

                {step === 4 && (
                    <button
                        type="button"
                        onClick={() => setIsNameModalOpen(true)}
                        className="text-xs font-bold text-white/95 hover:text-amber-200 bg-black/45 hover:bg-black/60 px-4 py-1.5 rounded-full transition cursor-pointer"
                    >
                        Ganti Nama ({playerName})
                    </button>
                )}
            </div>

            {/* Bottom-right wooden signpost Level 1 (appears at final step) */}
            {step === 4 && (
                <div className="absolute z-20 right-4 md:right-8 bottom-0 translate-y-10 animate-bubble-pop">
                    <WoodenSignButton
                        src={signLevel1}
                        alt="Level 1"
                        onClick={handleEnterLevelOne}
                    />
                </div>
            )}

            {/* Centered focus modal for player name input */}
            <NameInputModal
                key={isNameModalOpen ? 'open' : 'closed'}
                isOpen={isNameModalOpen}
                initialName={playerName}
                onSubmit={handleSaveName}
                onClose={step > 0 ? () => setIsNameModalOpen(false) : undefined}
            />
        </main>
    )
}

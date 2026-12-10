import { useNavigate } from 'react-router'
import bgLevel3 from '../assets/img/bg_level_3.jpeg'
import papanTulis from '../assets/img/papan_tulis.webp'
import boyGirlSearching from '../assets/img/boy_girl_searching.webp'
import questions from '../data/level-three.json'
import LevelStage from '../components/LevelStage'
import QuizBoard from '../components/QuizBoard'
import ComicBubble from '../ui/ComicBubble'
import useLevelDialog from '../hooks/useLevelDialog'
import { POINTS_PER_QUESTION, setLevelScore } from '../utils/gameStorage'

const LEVEL_THREE_DIALOGS = {
    prompts: [
        'Perhatikan informasi dengan sangat teliti... Jangan sampai terkecoh!',
        'Bandingkan setiap ciri dengan teliti!',
        'Jangan hanya melihat sekilas!',
        'Apakah kamu yakin dengan analisismu?',
        'Perhatikan hubungan antardata!',
        'Ini bukan soal hafalan... tapi soal pemahaman!',
    ],
    correct: 'Luar biasa! Analisismu tepat! Kamu benar-benar memahami materi ini!',
    wrong: 'Oops... jawabanmu belum tepat! Perhatikan kembali ciri-ciri setiap wilayah ya!',
    finish: 'Luar biasa! Kamu telah menuntaskan level terakhir! Siap melihat hasil akhir misimu?',
}

export default function LevelThree({ onComplete }) {
    const navigate = useNavigate()
    const { bubble, handleQuizStatus } = useLevelDialog(LEVEL_THREE_DIALOGS)

    const handleStatusChange = (event) => {
        handleQuizStatus(event)
        if (event.type === 'finish') {
            setLevelScore(3, event.score)
        }
    }

    const handleComplete = (score) => {
        setLevelScore(3, score)
        if (onComplete) {
            onComplete(score)
        } else {
            navigate('/result')
        }
    }

    return (
        <LevelStage
            background={bgLevel3}
            boardImage={papanTulis}
            decorations={
                <>
                    <div className="absolute z-40 left-4 top-[14%]">
                        <ComicBubble
                            message={bubble.message}
                            mood={bubble.mood}
                            tailPosition="bottom-right"
                        />
                    </div>
                    <img
                        draggable={false}
                        className="absolute w-1/3 -bottom-5 left-20"
                        src={boyGirlSearching}
                        alt="boyGirl_searching"
                    />
                </>
            }
        >
            <QuizBoard
                levelNumber={3}
                questions={questions}
                pointsPerQuestion={POINTS_PER_QUESTION}
                questionClassName="h-36"
                questionTextClassName="text-sm md:text-[15px]"
                correctFeedback="Luar biasa! Analisismu tepat!"
                wrongFeedback="Oops... jawabanmu belum tepat!"
                closingMessage={LEVEL_THREE_DIALOGS.finish}
                nextLevelLabel="Lihat Hasil Akhir"
                onComplete={handleComplete}
                onStatusChange={handleStatusChange}
            />
        </LevelStage>
    )
}

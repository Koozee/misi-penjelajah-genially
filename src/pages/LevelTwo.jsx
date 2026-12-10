import { useNavigate } from 'react-router'
import bgLevel2 from '../assets/img/bg_level_2.jpeg'
import papanTulis from '../assets/img/papan_tulis.webp'
import orangutan from '../assets/img/orangutan.webp'
import girlSearching from '../assets/img/girl_searching.webp'
import signLevel3 from '../assets/img/sign_level_3.webp'
import questions from '../data/level-two.json'
import LevelStage from '../components/LevelStage'
import QuizBoard from '../components/QuizBoard'
import ComicBubble from '../ui/ComicBubble'
import useLevelDialog from '../hooks/useLevelDialog'
import { POINTS_PER_QUESTION, setLevelScore } from '../utils/gameStorage'

const LEVEL_TWO_DIALOGS = {
    prompts: [
        'Perhatikan ciri wilayah berikut dengan teliti... Jangan sampai tertukar!',
        'Ciri wilayahnya bisa jadi petunjuk utama!',
        'Perhatikan perbedaan antara wilayah barat, tengah, dan timur!',
        'Apakah ini termasuk Asiatis, Australis, atau Peralihan?',
    ],
    correct: 'Keren! Kamu berhasil menentukan wilayahnya! Kamu mulai memahami persebaran makhluk hidup!',
    wrong: 'Oops... masih kurang tepat! Ingat ciri khas setiap wilayah ya!',
    finish: 'Bagus! Kamu sudah memahami persebaran makhluk hidup. Tinggal satu tahap lagi untuk menyelesaikan misi!',
}

export default function LevelTwo({ onComplete }) {
    const navigate = useNavigate()
    const { bubble, handleQuizStatus } = useLevelDialog(LEVEL_TWO_DIALOGS)

    const handleStatusChange = (event) => {
        handleQuizStatus(event)
        if (event.type === 'finish') {
            setLevelScore(2, event.score)
        }
    }

    const handleComplete = (score) => {
        setLevelScore(2, score)
        if (onComplete) {
            onComplete(score)
        } else {
            navigate('/level-three')
        }
    }

    return (
        <LevelStage
            background={bgLevel2}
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
                        src={girlSearching}
                        alt="girl_searching"
                    />
                    <img
                        draggable={false}
                        className="absolute w-1/4 h-auto left-0 top-0 translate-x-full translate-y-1/4"
                        src={orangutan}
                        alt="orangutan"
                    />
                </>
            }
        >
            <QuizBoard
                levelNumber={2}
                questions={questions}
                pointsPerQuestion={POINTS_PER_QUESTION}
                questionClassName="h-34"
                questionTextClassName="text-base"
                correctFeedback="Keren! Kamu berhasil menentukan wilayahnya!"
                wrongFeedback="Oops... masih kurang tepat!"
                closingMessage={LEVEL_TWO_DIALOGS.finish}
                nextLevelLabel="Lanjut ke Level 3"
                nextSignImage={signLevel3}
                onComplete={handleComplete}
                onStatusChange={handleStatusChange}
            />
        </LevelStage>
    )
}

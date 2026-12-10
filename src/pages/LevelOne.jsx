import { useNavigate } from 'react-router'
import bgLevel1 from '../assets/img/bg_level_1.jpeg'
import papanTulis from '../assets/img/papan_tulis.webp'
import burungCendrawasih from '../assets/img/burung_cendrawasih.webp'
import boySearching from '../assets/img/boy_searching.webp'
import signLevel2 from '../assets/img/sign_level_2.webp'
import questions from '../data/level-one.json'
import LevelStage from '../components/LevelStage'
import QuizBoard from '../components/QuizBoard'
import ComicBubble from '../ui/ComicBubble'
import useLevelDialog from '../hooks/useLevelDialog'
import { POINTS_PER_QUESTION, setLevelScore } from '../utils/gameStorage'

const levelOneImages = import.meta.glob('../assets/img/level_1/*.jpg', {
    eager: true,
    import: 'default',
})

const LEVEL_ONE_DIALOGS = {
    prompts: [
        'Perhatikan gambar dan deskripsi berikut dengan baik... Jangan sampai salah mengenali!',
        'Coba perhatikan lagi... ada petunjuk penting di deskripsi!',
        'Jangan terburu-buru memilih jawaban!',
        'Apakah kamu yakin dengan pilihanmu?',
    ],
    correct: 'Hebat! Kamu berhasil mengenalinya! Kamu mulai memahami ciri-ciri makhluk hidup!',
    wrong: 'Oops... jawabanmu belum tepat! Yuk, lebih teliti lagi di soal berikutnya!',
    finish: 'Bagus! Kamu sudah mulai mengenali makhluk hidup. Siap ke tantangan berikutnya?',
}

export default function LevelOne({ onComplete }) {
    const navigate = useNavigate()
    const { bubble, handleQuizStatus } = useLevelDialog(LEVEL_ONE_DIALOGS)

    const handleStatusChange = (event) => {
        handleQuizStatus(event)
        if (event.type === 'finish') {
            setLevelScore(1, event.score)
        }
    }

    const handleComplete = (score) => {
        setLevelScore(1, score)
        if (onComplete) {
            onComplete(score)
        } else {
            navigate('/level-two')
        }
    }

    return (
        <LevelStage
            background={bgLevel1}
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
                        className="absolute -scale-x-100 w-1/3 -bottom-5 left-20"
                        src={boySearching}
                        alt="boy_searching"
                    />
                    <img
                        draggable={false}
                        className="absolute w-1/4 h-auto left-0 top-0 translate-x-10/12"
                        src={burungCendrawasih}
                        alt="burung_cendrawasih"
                    />
                </>
            }
        >
            <QuizBoard
                levelNumber={1}
                questions={questions}
                imageMap={levelOneImages}
                pointsPerQuestion={POINTS_PER_QUESTION}
                correctFeedback="Hebat! Kamu berhasil mengenalinya!"
                wrongFeedback="Oops... jawabanmu belum tepat!"
                closingMessage={LEVEL_ONE_DIALOGS.finish}
                nextLevelLabel="Lanjut ke Level 2"
                nextSignImage={signLevel2}
                onComplete={handleComplete}
                onStatusChange={handleStatusChange}
            />
        </LevelStage>
    )
}

import { useState } from 'react'
import OptionButton from '../ui/OptionButton'
import FeedbackBanner from '../ui/FeedbackBanner'
import QuizHeader from './QuizHeader'
import QuestionDisplay from './QuestionDisplay'
import LevelResult from './LevelResult'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

export default function QuizBoard({
    levelNumber,
    questions,
    imageMap,
    pointsPerQuestion = 10,
    correctFeedback = 'Hebat! Jawabanmu tepat!',
    wrongFeedback = 'Oops... jawabanmu belum tepat!',
    closingMessage,
    nextLevelLabel,
    nextSignImage,
    questionClassName,
    questionTextClassName,
    onComplete,
    onStatusChange,
}) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [score, setScore] = useState(0)
    const [isFinished, setIsFinished] = useState(false)

    const currentQuestion = questions[currentIndex]
    const isAnswered = selectedAnswer !== null
    const isCorrect = selectedAnswer === currentQuestion.correct_answer
    const imageSrc = currentQuestion.image && imageMap
        ? imageMap[currentQuestion.image]
        : null

    const getOptionState = (option) => {
        if (!isAnswered) return 'idle'
        if (option === currentQuestion.correct_answer) return 'correct'
        if (option === selectedAnswer) return 'wrong'
        return 'muted'
    }

    const handleSelectAnswer = (option) => {
        if (isAnswered) return
        setSelectedAnswer(option)
        const right = option === currentQuestion.correct_answer
        const nextScore = right ? score + pointsPerQuestion : score
        if (right) {
            setScore(nextScore)
        }
        onStatusChange?.({
            type: right ? 'correct' : 'wrong',
            questionIndex: currentIndex,
            selectedAnswer: option,
            correctAnswer: currentQuestion.correct_answer,
            score: nextScore,
        })
    }

    const handleNext = () => {
        if (currentIndex + 1 < questions.length) {
            const nextIndex = currentIndex + 1
            setCurrentIndex(nextIndex)
            setSelectedAnswer(null)
            onStatusChange?.({
                type: 'question',
                questionIndex: nextIndex,
                score,
            })
        } else {
            setIsFinished(true)
            onStatusChange?.({
                type: 'finish',
                score,
            })
        }
    }

    const handleRestart = () => {
        setCurrentIndex(0)
        setSelectedAnswer(null)
        setScore(0)
        setIsFinished(false)
        onStatusChange?.({
            type: 'question',
            questionIndex: 0,
            score: 0,
        })
    }

    if (isFinished) {
        return (
            <LevelResult
                levelNumber={levelNumber}
                score={score}
                maxScore={questions.length * pointsPerQuestion}
                closingMessage={closingMessage}
                nextLabel={nextLevelLabel}
                nextSignImage={nextSignImage}
                onRestart={handleRestart}
                onNext={onComplete ? () => onComplete(score) : undefined}
            />
        )
    }

    return (
        <>
            <QuizHeader
                current={currentIndex + 1}
                total={questions.length}
                score={score}
            />

            <QuestionDisplay
                question={currentQuestion.question}
                imageSrc={imageSrc}
                imageAlt={`Soal ${currentIndex + 1}`}
                className={questionClassName}
                textClassName={questionTextClassName}
            />

            <div className="grid grid-cols-2 auto-rows-fr gap-2">
                {currentQuestion.answer.map((option, idx) => (
                    <OptionButton
                        key={option}
                        label={OPTION_LABELS[idx]}
                        text={option}
                        state={getOptionState(option)}
                        disabled={isAnswered}
                        onClick={() => handleSelectAnswer(option)}
                    />
                ))}
            </div>

            {isAnswered && (
                <FeedbackBanner
                    isCorrect={isCorrect}
                    actionLabel={currentIndex + 1 < questions.length ? 'Lanjut →' : 'Lihat Skor →'}
                    onAction={handleNext}
                >
                    {isCorrect ? (
                        <>😊 <strong>Benar!</strong> {correctFeedback} (+{pointsPerQuestion} poin)</>
                    ) : (
                        <>😢 <strong>{wrongFeedback}</strong> Jawaban yang benar adalah: <strong>{currentQuestion.correct_answer}</strong></>
                    )}
                </FeedbackBanner>
            )}
        </>
    )
}

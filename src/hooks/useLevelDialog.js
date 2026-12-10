import { useState } from 'react'

export default function useLevelDialog({
    prompts = [],
    correct = 'Hebat! Jawabanmu tepat!',
    wrong = 'Oops... jawabanmu belum tepat! Yuk, lebih teliti lagi di soal berikutnya!',
    finish = 'Selamat! Kamu sudah menyelesaikan level ini!',
}) {
    const getPrompt = (index) => {
        if (!prompts.length) return ''
        return prompts[index % prompts.length]
    }

    const [bubble, setBubble] = useState({
        message: getPrompt(0),
        mood: 'thinking',
    })

    const handleQuizStatus = (event) => {
        switch (event.type) {
            case 'correct':
                setBubble({
                    message: typeof correct === 'function' ? correct(event) : correct,
                    mood: 'happy',
                })
                break
            case 'wrong':
                setBubble({
                    message: typeof wrong === 'function' ? wrong(event) : wrong,
                    mood: 'sad',
                })
                break
            case 'finish':
                setBubble({
                    message: typeof finish === 'function' ? finish(event) : finish,
                    mood: 'happy',
                })
                break
            case 'question':
            default:
                setBubble({
                    message: getPrompt(event.questionIndex ?? 0),
                    mood: 'thinking',
                })
                break
        }
    }

    return { bubble, setBubble, handleQuizStatus }
}

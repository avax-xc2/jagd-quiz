"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import {
  generateQuestionDeck,
  Question,
  QuizMode,
} from "@/lib/generateQuestion"

export default function MultipleChoiceQuiz({
  animalSlug,
}: {
  animalSlug: string
  mode: QuizMode
}) {
  const [deck, setDeck] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const totalQuestions = deck.length
  const questionNumber = currentIndex + 1
  const question = deck[currentIndex]

  useEffect(() => {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setStreak(0)
    setQuizFinished(false)
  }, [animalSlug])

  if (!question || totalQuestions === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-stone-800 bg-stone-900 p-8 text-stone-400">
        Quiz wird geladen...
      </div>
    )
  }

  const isCorrect = selectedAnswer === question.correctAnswer
  const progress = (questionNumber / totalQuestions) * 100

  function handleAnswer(answer: string) {
    if (selectedAnswer) return

    setSelectedAnswer(answer)

    if (answer === question.correctAnswer) {
      setScore((prev) => prev + 1)
      setStreak((prev) => prev + 1)
    } else {
      setStreak(0)
    }
  }

  function nextQuestion() {
    if (currentIndex >= totalQuestions - 1) {
      setQuizFinished(true)
      return
    }

    setCurrentIndex((prev) => prev + 1)
    setSelectedAnswer(null)
  }

  function restartQuiz() {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setStreak(0)
    setQuizFinished(false)
  }

  if (quizFinished) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border border-stone-800 bg-stone-900 p-8 text-center">
          <p className="mb-3 text-emerald-400">Quiz abgeschlossen</p>

          <h2 className="mb-4 text-5xl font-bold">
            {score} / {totalQuestions}
          </h2>

          <p className="mb-8 text-stone-400">
            {score >= Math.ceil(totalQuestions * 0.8)
              ? "Sehr stark."
              : score >= Math.ceil(totalQuestions * 0.6)
                ? "Solide."
                : "Weiter trainieren."}
          </p>

          <button
            onClick={restartQuiz}
            className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-stone-950 transition hover:bg-emerald-400"
          >
            Neues Quiz starten
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
          <Link
      href="/"
      className="
        mb-6
        inline-flex
        items-center
        gap-2
        text-stone-400
        transition
        hover:text-stone-100
      "
    >
      ← Zurück
    </Link>
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm text-stone-400">
              Frage {questionNumber} / {totalQuestions}
            </p>
            <p className="text-xl font-semibold">Punkte: {score}</p>
          </div>

          <div className="text-right">
            <p className="text-lg text-orange-400">🔥 {streak}</p>
            <p className="text-sm text-stone-500">Streak</p>
          </div>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-stone-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-stone-800 bg-stone-900 p-8">
        <p className="mb-3 text-emerald-400">Multiple Choice</p>

        <h2 className="mb-8 text-3xl font-bold">{question.question}</h2>

        <div className="space-y-4">
          {question.options.map((option) => {
            const isSelected = selectedAnswer === option
            const isCorrectOption = option === question.correctAnswer

            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`
                  w-full rounded-2xl border p-5 text-left transition
                  ${
                    !selectedAnswer
                      ? "border-stone-700 bg-stone-950 hover:border-emerald-500"
                      : ""
                  }
                  ${
                    isSelected && isCorrect
                      ? "border-emerald-500 bg-emerald-500/20"
                      : ""
                  }
                  ${
                    isSelected && !isCorrect
                      ? "border-red-500 bg-red-500/20"
                      : ""
                  }
                  ${
                    selectedAnswer && isCorrectOption
                      ? "border-emerald-500"
                      : ""
                  }
                `}
              >
                {option}
              </button>
            )
          })}
        </div>

        {selectedAnswer && (
          <div className="mt-8">
            <p
              className={`mb-4 text-lg ${
                isCorrect ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {isCorrect
                ? "Richtig!"
                : `Falsch! Richtige Antwort: ${question.correctAnswer}`}
            </p>

            <button
              onClick={nextQuestion}
              className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-stone-950 transition hover:bg-emerald-400"
            >
              {currentIndex >= totalQuestions - 1
                ? "Quiz beenden"
                : "Nächste Frage"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
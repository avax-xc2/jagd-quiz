"use client"
import Link from "next/link"
import { useEffect, useState } from "react"

import {
  generateQuestionDeck,
  Question,
  QuizMode,
} from "@/lib/generateQuestion"

export default function FillBlankQuiz({
  animalSlug,
}: {
  animalSlug: string
  mode: QuizMode
}) {
  const [deck, setDeck] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [input, setInput] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [isCorrect, setIsCorrect] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  useEffect(() => {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
  }, [animalSlug])

  const question = deck[currentIndex]
  const totalQuestions = deck.length
  const questionNumber = currentIndex + 1

  if (!question || totalQuestions === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-stone-800 bg-stone-900 p-8 text-stone-400">
        Quiz wird geladen...
      </div>
    )
  }

  const progress = (questionNumber / totalQuestions) * 100

  function normalize(text: string) {
    return text.toLowerCase().trim().replace(/\s+/g, " ")
  }

  function handleSubmit() {
    if (submitted) return

    const correct =
      normalize(input) === normalize(question.correctAnswer)

    setIsCorrect(correct)

    if (correct) {
      setScore((prev) => prev + 1)
    }

    setSubmitted(true)
  }

  function nextQuestion() {
    if (currentIndex >= totalQuestions - 1) {
      setQuizFinished(true)
      return
    }

    setCurrentIndex((prev) => prev + 1)
    setInput("")
    setSubmitted(false)
  }

  function restartQuiz() {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
    setInput("")
    setSubmitted(false)
    setScore(0)
    setIsCorrect(false)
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
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-stone-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-stone-800 bg-stone-900 p-8">
        <p className="mb-3 text-emerald-400">Lückentext</p>

        <h2 className="mb-8 text-3xl font-bold">{question.question}</h2>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={submitted}
          placeholder="Antwort eingeben..."
          className="w-full rounded-2xl border border-stone-700 bg-stone-950 p-5 text-lg outline-none focus:border-emerald-500"
        />

        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="mt-6 rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-stone-950 transition hover:bg-emerald-400"
          >
            Prüfen
          </button>
        ) : (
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
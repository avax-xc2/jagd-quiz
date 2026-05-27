"use client"
import Link from "next/link"
import { useEffect, useState } from "react"

import {
  generateQuestionDeck,
  Question,
  QuizMode,
} from "@/lib/generateQuestion"

export default function FlashcardQuiz({
  animalSlug,
}: {
  animalSlug: string
  mode: QuizMode
}) {
  const [deck, setDeck] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [known, setKnown] = useState(0)
  const [unknown, setUnknown] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
  }, [animalSlug])

  const question = deck[currentIndex]
  const totalCards = deck.length
  const cardNumber = currentIndex + 1

  if (!question || totalCards === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-stone-800 bg-stone-900 p-8 text-stone-400">
        Karteikarten werden geladen...
      </div>
    )
  }

  const progress = (cardNumber / totalCards) * 100

  function nextCard(knewAnswer: boolean) {
    if (knewAnswer) {
      setKnown((prev) => prev + 1)
    } else {
      setUnknown((prev) => prev + 1)
    }

    if (currentIndex >= totalCards - 1) {
      setFinished(true)
      return
    }

    setCurrentIndex((prev) => prev + 1)
    setRevealed(false)
  }

  function restart() {
    setDeck(generateQuestionDeck(animalSlug))
    setCurrentIndex(0)
    setRevealed(false)
    setKnown(0)
    setUnknown(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border border-stone-800 bg-stone-900 p-8 text-center">
          <p className="mb-3 text-emerald-400">Karteikarten abgeschlossen</p>

          <h2 className="mb-4 text-5xl font-bold">
            {known} / {totalCards}
          </h2>

          <p className="mb-8 text-stone-400">
            Gewusst: {known} · Nicht gewusst: {unknown}
          </p>

          <button
            onClick={restart}
            className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-stone-950 transition hover:bg-emerald-400"
          >
            Neu starten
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
              Karte {cardNumber} / {totalCards}
            </p>
            <p className="text-xl font-semibold">Gewusst: {known}</p>
          </div>

          <div className="text-right">
            <p className="text-lg text-red-400">{unknown}</p>
            <p className="text-sm text-stone-500">Nicht gewusst</p>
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
        <p className="mb-3 text-emerald-400">Karteikarte</p>

        <h2 className="mb-8 text-3xl font-bold">{question.question}</h2>

        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="w-full rounded-2xl bg-emerald-500 px-6 py-5 font-semibold text-stone-950 transition hover:bg-emerald-400"
          >
            Antwort aufdecken
          </button>
        ) : (
          <div>
            <div className="mb-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
              <p className="mb-2 text-sm text-emerald-400">Antwort</p>
              <p className="text-2xl font-semibold">
                {question.correctAnswer}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => nextCard(false)}
                className="rounded-2xl border border-red-500/40 bg-red-500/10 px-6 py-5 font-semibold text-red-300 transition hover:bg-red-500/20"
              >
                Nicht gewusst
              </button>

              <button
                onClick={() => nextCard(true)}
                className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-5 font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Gewusst
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
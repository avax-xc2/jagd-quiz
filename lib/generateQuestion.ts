// lib/generateQuestion.ts

import { animals, Animal } from "@/data/animals"

export type QuizMode = "multiple-choice" | "fill-blank" | "flashcards"

export type Question = {
  id: string
  question: string
  correctAnswer: string
  options: string[]
}

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5)
}

function getAnimals(filter: string): Animal[] {
  if (filter === "all") return animals

  const byCategory = animals.filter((animal) => animal.category === filter)
  if (byCategory.length > 0) return byCategory

  return animals.filter((animal) => animal.slug === filter)
}

function makeOptions(correctAnswer: string, wrongAnswers: string[]) {
  const uniqueWrongAnswers = Array.from(new Set(wrongAnswers)).filter(
    (answer) => answer !== correctAnswer && answer !== "-"
  )

  return shuffleArray([
    correctAnswer,
    ...shuffleArray(uniqueWrongAnswers).slice(0, 3),
  ])
}

function systematikText(animal: Animal) {
  return animal.systematik.join(" → ")
}

export function generateQuestionDeck(filter: string): Question[] {
  const selectedAnimals = getAnimals(filter)

  const questions = selectedAnimals.flatMap((animal) => [
    {
      id: `${animal.slug}-systematik`,
      question: `Wie lautet die biologische Systematik von ${animal.name}?`,
      correctAnswer: systematikText(animal),
      options: makeOptions(
        systematikText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(systematikText)
      ),
    },
    {
      id: `${animal.slug}-gewicht`,
      question: `Welches Gewicht erreicht ${animal.name}?`,
      correctAnswer: animal.gewicht,
      options: makeOptions(
        animal.gewicht,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.gewicht)
      ),
    },
    {
      id: `${animal.slug}-paarungszeit`,
      question: `Wann ist die Paarungszeit von ${animal.name}?`,
      correctAnswer: animal.paarungszeit,
      options: makeOptions(
        animal.paarungszeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.paarungszeit)
      ),
    },
    {
      id: `${animal.slug}-tragzeit`,
      question: `Wie lange ist die Tragzeit von ${animal.name}?`,
      correctAnswer: animal.tragzeit,
      options: makeOptions(
        animal.tragzeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.tragzeit)
      ),
    },
    {
      id: `${animal.slug}-setzzeit`,
      question: `Wann ist die Setzzeit/Wurfzeit von ${animal.name}?`,
      correctAnswer: animal.setzzeit,
      options: makeOptions(
        animal.setzzeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.setzzeit)
      ),
    },
    {
      id: `${animal.slug}-saeugezeit`,
      question: `Wie lange ist die Säugezeit von ${animal.name}?`,
      correctAnswer: animal.saeugezeit,
      options: makeOptions(
        animal.saeugezeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.saeugezeit)
      ),
    },
    {
      id: `${animal.slug}-nahrung`,
      question: `Welche Nahrung nimmt ${animal.name} auf?`,
      correctAnswer: animal.nahrung,
      options: makeOptions(
        animal.nahrung,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.nahrung)
      ),
    },
    {
      id: `${animal.slug}-beutegreifer`,
      question: `Welche natürlichen Beutegreifer hat ${animal.name}?`,
      correctAnswer: animal.beutegreifer,
      options: makeOptions(
        animal.beutegreifer,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.beutegreifer)
      ),
    },
    {
      id: `${animal.slug}-verbreitung`,
      question: `Wo liegt das Verbreitungsgebiet von ${animal.name}?`,
      correctAnswer: animal.verbreitung,
      options: makeOptions(
        animal.verbreitung,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.verbreitung)
      ),
    },
  ])

  return shuffleArray(questions)
}
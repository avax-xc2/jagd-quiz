import { animals } from "@/data/animals"

export type Question = {
  question: string
  correctAnswer: string
  options: string[]
}

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5)
}

export function generateQuestion(): Question {
  const questionTypes = [
    generatePaarungszeitQuestion,
    generateTragzeitQuestion,
    generateAesungstypQuestion,
  ]

  const randomType =
    questionTypes[
      Math.floor(Math.random() * questionTypes.length)
    ]

  return randomType()
}

function generatePaarungszeitQuestion(): Question {
  const animal =
    animals[Math.floor(Math.random() * animals.length)]

  const correctAnswer = animal.facts.paarungszeit

  const wrongAnswers = animals
    .filter((a) => a.slug !== animal.slug)
    .map((a) => a.facts.paarungszeit)

  return {
    question: `Wann ist die Paarungszeit des ${animal.name}s?`,
    correctAnswer,
    options: shuffleArray([
      correctAnswer,
      ...shuffleArray(wrongAnswers).slice(0, 3),
    ]),
  }
}

function generateTragzeitQuestion(): Question {
  const animal =
    animals[Math.floor(Math.random() * animals.length)]

  const correctAnswer =
    animal.facts.tragzeit.duration

  const wrongAnswers = animals
    .filter((a) => a.slug !== animal.slug)
    .map((a) => a.facts.tragzeit.duration)

  return {
    question: `Wie lange ist die Tragzeit des ${animal.name}s?`,
    correctAnswer,
    options: shuffleArray([
      correctAnswer,
      ...shuffleArray(wrongAnswers).slice(0, 3),
    ]),
  }
}

function generateAesungstypQuestion(): Question {
  const animal =
    animals[Math.floor(Math.random() * animals.length)]

  const correctAnswer =
    animal.facts.nahrung.type

  const wrongAnswers = animals
    .filter((a) => a.slug !== animal.slug)
    .map((a) => a.facts.nahrung.type)

  return {
    question: `Welchen Äsungstyp hat der ${animal.name}?`,
    correctAnswer,
    options: shuffleArray([
      correctAnswer,
      ...shuffleArray(wrongAnswers).slice(0, 3),
    ]),
  }
}
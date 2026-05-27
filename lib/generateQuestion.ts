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

function getAnimals(animalSlug: string): Animal[] {
  if (animalSlug === "all") return animals
  return animals.filter((animal) => animal.slug === animalSlug)
}

function makeOptions(correctAnswer: string, wrongAnswers: string[]) {
  const uniqueWrongAnswers = Array.from(new Set(wrongAnswers)).filter(
    (answer) => answer !== correctAnswer
  )

  return shuffleArray([
    correctAnswer,
    ...shuffleArray(uniqueWrongAnswers).slice(0, 3),
  ])
}

function gewichtText(animal: Animal) {
  return [
    animal.facts.gewicht.male,
    animal.facts.gewicht.female,
    animal.facts.gewicht.juvenile,
  ]
    .filter(Boolean)
    .join(" · ")
}

function setzzeitText(animal: Animal) {
  return `${animal.facts.setzzeit.period} · ${animal.facts.setzzeit.young}`
}

function nahrungText(animal: Animal) {
  return `${animal.facts.nahrung.type}: ${animal.facts.nahrung.foods.join(", ")}`
}

function beutegreiferText(animal: Animal) {
  return animal.facts.beutegreifer.join(", ")
}

function schaedenText(animal: Animal) {
  return animal.facts.schaeden.join(", ")
}

function verbreitungText(animal: Animal) {
  return animal.facts.verbreitung.join(", ")
}

function taxonomyText(animal: Animal) {
  return animal.taxonomy.join(" → ")
}

export function generateQuestionDeck(animalSlug: string): Question[] {
  const selectedAnimals = getAnimals(animalSlug)

  const questions = selectedAnimals.flatMap((animal) => [
    {
      id: `${animal.slug}-taxonomy`,
      question: `Wie lautet die biologische Systematik ${animal.grammar.genitive}?`,
      correctAnswer: taxonomyText(animal),
      options: makeOptions(
        taxonomyText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(taxonomyText)
      ),
    },
    {
      id: `${animal.slug}-gewicht`,
      question: `Welches Gewicht erreicht ${animal.grammar.nominative}?`,
      correctAnswer: gewichtText(animal),
      options: makeOptions(
        gewichtText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(gewichtText)
      ),
    },
    {
      id: `${animal.slug}-paarungszeit`,
      question: `Wann ist die Paarungszeit ${animal.grammar.genitive}?`,
      correctAnswer: animal.facts.paarungszeit,
      options: makeOptions(
        animal.facts.paarungszeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.facts.paarungszeit)
      ),
    },
    {
      id: `${animal.slug}-paarungszeit-name`,
      question: `Wie heisst die Paarungszeit ${animal.grammar.genitive}?`,
      correctAnswer: animal.facts.paarungszeitName,
      options: makeOptions(
        animal.facts.paarungszeitName,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.facts.paarungszeitName)
      ),
    },
    {
      id: `${animal.slug}-tragzeit`,
      question: `Wie lange ist die Tragzeit ${animal.grammar.genitive}?`,
      correctAnswer: animal.facts.tragzeit.duration,
      options: makeOptions(
        animal.facts.tragzeit.duration,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.facts.tragzeit.duration)
      ),
    },
    {
      id: `${animal.slug}-setzzeit`,
      question: `Wann ist die Setzzeit/Wurfzeit ${animal.grammar.genitive}?`,
      correctAnswer: setzzeitText(animal),
      options: makeOptions(
        setzzeitText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(setzzeitText)
      ),
    },
    {
      id: `${animal.slug}-saeugezeit`,
      question: `Wie lange ist die Säugezeit ${animal.grammar.genitive}?`,
      correctAnswer: animal.facts.saeugezeit,
      options: makeOptions(
        animal.facts.saeugezeit,
        animals.filter((a) => a.slug !== animal.slug).map((a) => a.facts.saeugezeit)
      ),
    },
    {
      id: `${animal.slug}-nahrung`,
      question: `Welche Nahrung nimmt ${animal.grammar.nominative} auf?`,
      correctAnswer: nahrungText(animal),
      options: makeOptions(
        nahrungText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(nahrungText)
      ),
    },
    {
      id: `${animal.slug}-beutegreifer`,
      question: `Welche natürlichen Beutegreifer hat ${animal.grammar.nominative}?`,
      correctAnswer: beutegreiferText(animal),
      options: makeOptions(
        beutegreiferText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(beutegreiferText)
      ),
    },
    {
      id: `${animal.slug}-schaeden`,
      question: `Welche typischen Schäden verursacht ${animal.grammar.nominative}?`,
      correctAnswer: schaedenText(animal),
      options: makeOptions(
        schaedenText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(schaedenText)
      ),
    },
    {
      id: `${animal.slug}-verbreitung`,
      question: `Wo liegt das Verbreitungsgebiet ${animal.grammar.genitive}?`,
      correctAnswer: verbreitungText(animal),
      options: makeOptions(
        verbreitungText(animal),
        animals.filter((a) => a.slug !== animal.slug).map(verbreitungText)
      ),
    },
  ])

  return shuffleArray(questions)
}
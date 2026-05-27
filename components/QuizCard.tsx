import MultipleChoiceQuiz from "./quiz/MultipleChoiceQuiz"
import FillBlankQuiz from "./quiz/FillBlankQuiz"
import FlashcardQuiz from "./quiz/FlashcardQuiz"

import { QuizMode } from "@/lib/generateQuestion"

export default function QuizCard({
  animalSlug,
  mode,
}: {
  animalSlug: string
  mode: QuizMode
}) {
  switch (mode) {
    case "multiple-choice":
      return (
        <MultipleChoiceQuiz
          animalSlug={animalSlug}
          mode={mode}
        />
      )

    case "fill-blank":
      return (
        <FillBlankQuiz
          animalSlug={animalSlug}
          mode={mode}
        />
      )

    case "flashcards":
      return (
        <FlashcardQuiz
          animalSlug={animalSlug}
          mode={mode}
        />
      )

    default:
      return (
        <MultipleChoiceQuiz
          animalSlug={animalSlug}
          mode="multiple-choice"
        />
      )
  }
}
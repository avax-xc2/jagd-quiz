import QuizCard from "@/components/QuizCard"
import { QuizMode } from "@/lib/generateQuestion"

type PageProps = {
  searchParams: Promise<{
    animal?: string
    mode?: QuizMode
  }>
}

export default async function QuizPage({
  searchParams,
}: PageProps) {
  const params = await searchParams

  const animalSlug = params.animal || "all"

  const mode =
    params.mode || "multiple-choice"

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 p-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            Jagdquiz
          </h1>

          <p className="text-stone-400">
            Trainiere dein Wissen über Schweizer Wildtiere
          </p>
        </div>

        <QuizCard
          animalSlug={animalSlug}
          mode={mode}
        />
      </div>
    </main>
  )
}
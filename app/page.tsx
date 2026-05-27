import Link from "next/link"
import { animals } from "@/data/animals"
import { ListChecks, Keyboard, Layers, PawPrint } from "lucide-react"

const categories = [
  { key: "schalenwild", title: "Schalenwild" },
  { key: "raubwild", title: "Raubwild" },
  { key: "hasentiere", title: "Hasentiere" },
  { key: "nagetiere", title: "Nagetiere" },
] as const

const modes = [
  { id: "multiple-choice", title: "Multiple Choice", icon: ListChecks },
  { id: "fill-blank", title: "Lückentext", icon: Keyboard },
  { id: "flashcards", title: "Karteikarten", icon: Layers },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-950 p-6 text-stone-100">
      <div className="mx-auto max-w-6xl">
        <section className="mb-10">
          <p className="mb-3 text-emerald-400">Jägerprüfung Schweiz</p>
          <h1 className="mb-4 text-5xl font-bold">Jagdquiz Schweiz</h1>
          <p className="max-w-2xl text-lg text-stone-400">
            Wildtierbiologie lernen für die Jagdprüfung.
          </p>
        </section>

        {categories.map((category) => {
          const categoryAnimals = animals.filter(
            (animal) => animal.category === category.key
          )

          return (
            <section key={category.key} className="mb-12">
              <div className="mb-5 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold">{category.title}</h2>

                <div className="flex flex-wrap gap-2">
                  {modes.map((mode) => {
                    const Icon = mode.icon

                    return (
                      <Link
                        key={mode.id}
                        href={`/quiz?category=${category.key}&mode=${mode.id}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-900 px-3 py-2 text-sm text-stone-300 transition hover:border-emerald-500 hover:text-stone-100"
                      >
                        <Icon size={16} />
                        {mode.title}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryAnimals.map((animal) => (
                  <div
                    key={animal.slug}
                    className="rounded-3xl border border-stone-800 bg-stone-900 p-6"
                  >
                    <h3 className="text-2xl font-semibold">{animal.name}</h3>

                    <p className="mt-2 text-sm text-stone-500">
                      {animal.systematik.join(" → ")}
                    </p>

                    <div className="mt-5 grid gap-3">
                      {modes.map((mode) => {
                        const Icon = mode.icon

                        return (
                          <Link
                            key={mode.id}
                            href={`/quiz?animal=${animal.slug}&mode=${mode.id}`}
                            className="flex items-center gap-3 rounded-2xl border border-stone-700 bg-stone-950 p-4 transition hover:border-emerald-500"
                          >
                            <Icon size={18} className="text-emerald-400" />
                            <span>{mode.title}</span>
                          </Link>
                        )
                      })}
                    </div>

                    <Link
                      href={`/tiere/${animal.slug}`}
                      className="mt-5 inline-block text-sm text-stone-400 hover:text-stone-100"
                    >
                      Steckbrief ansehen →
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )
        })}

        <section className="mt-12 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-500/20 p-3">
              <PawPrint className="text-emerald-400" />
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Alle Tierarten</h2>
              <p className="text-stone-400">
                Alle Kategorien gemischt trainieren.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {modes.map((mode) => {
              const Icon = mode.icon

              return (
                <Link
                  key={mode.id}
                  href={`/quiz?animal=all&mode=${mode.id}`}
                  className="flex items-center gap-3 rounded-2xl border border-stone-700 bg-stone-950 p-4 transition hover:border-emerald-500"
                >
                  <Icon size={20} className="text-emerald-400" />
                  <span>{mode.title}</span>
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}
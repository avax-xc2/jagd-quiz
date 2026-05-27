import Link from "next/link"
import { animals } from "@/data/animals"
import { PawPrint, ListChecks, Keyboard, Layers } from "lucide-react"

const modes = [
  {
    id: "multiple-choice",
    title: "Multiple Choice",
    description: "Antwort aus vier Optionen wählen",
    icon: ListChecks,
  },
  {
    id: "fill-blank",
    title: "Lückentext",
    description: "Antwort selber eintippen",
    icon: Keyboard,
  },
  {
    id: "flashcards",
    title: "Karteikarten",
    description: "Antwort aufdecken und selbst prüfen",
    icon: Layers,
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-950 p-6 text-stone-100">
      <div className="mx-auto max-w-6xl">
        <section className="mb-10">
          <p className="mb-3 text-emerald-400">Jägerprüfung Schweiz</p>
          <h1 className="mb-4 text-5xl font-bold">Schalenwild trainieren</h1>
          <p className="max-w-2xl text-lg text-stone-400">
            Wähle eine Tierart und einen Lernmodus. Trainiere Systematik,
            Gewicht, Paarungszeit, Tragzeit, Setzzeit, Säugezeit, Nahrung,
            Beutegreifer, Schäden und Verbreitung.
          </p>
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-semibold">Einzelne Tierart üben</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {animals.map((animal) => (
              <div
                key={animal.slug}
                className="rounded-3xl border border-stone-800 bg-stone-900 p-6"
              >
                <div className="mb-5">
                  <p className="text-sm text-emerald-400">{animal.category}</p>
                  <h3 className="text-2xl font-semibold">{animal.name}</h3>
                  <p className="text-sm italic text-stone-500">
                    {animal.latinName}
                  </p>

                  <p className="mt-3 text-sm text-stone-400">
                    {animal.taxonomy.join(" → ")}
                  </p>
                </div>

                <ModeLinks animalSlug={animal.slug} />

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

        <section className="mt-12 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-500/20 p-3">
              <PawPrint className="text-emerald-400" />
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Alle Schalenwildarten</h2>
              <p className="text-stone-400">
                Reh, Rothirsch, Gams, Steinbock und Wildschwein gemischt.
              </p>
            </div>
          </div>

          <ModeLinks animalSlug="all" />
        </section>
      </div>
    </main>
  )
}

function ModeLinks({ animalSlug }: { animalSlug: string }) {
  return (
    <div className="grid gap-3">
      {modes.map((mode) => {
        const Icon = mode.icon

        return (
          <Link
            key={mode.id}
            href={`/quiz?animal=${animalSlug}&mode=${mode.id}`}
            className="flex items-center gap-3 rounded-2xl border border-stone-700 bg-stone-950 p-4 transition hover:border-emerald-500"
          >
            <Icon size={20} className="text-emerald-400" />

            <div>
              <p className="font-medium">{mode.title}</p>
              <p className="text-sm text-stone-500">{mode.description}</p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
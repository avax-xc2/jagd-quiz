import Link from "next/link"
import { notFound } from "next/navigation"
import { animals } from "@/data/animals"
import { ArrowLeft, Calendar, Scale, Leaf, MapPin, Skull } from "lucide-react"

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return animals.map((animal) => ({
    slug: animal.slug,
  }))
}

export default async function AnimalPage({ params }: PageProps) {
  const { slug } = await params
  const animal = animals.find((animal) => animal.slug === slug)

  if (!animal) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 p-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-stone-400 hover:text-stone-100 mb-8"
        >
          <ArrowLeft size={18} />
          Zurück
        </Link>

        <section className="mb-8">
          <p className="text-emerald-400 mb-2">{animal.category}</p>
          <h1 className="text-5xl font-bold mb-2">{animal.name}</h1>
          <p className="text-stone-500 italic">{animal.latinName}</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 mb-8">
          <FactCard
            icon={<Scale />}
            label="Gewicht"
            value={[
              animal.facts.gewicht.male,
              animal.facts.gewicht.female,
              animal.facts.gewicht.juvenile,
            ]
              .filter(Boolean)
              .join(" · ")}
          />

          <FactCard
            icon={<Calendar />}
            label="Paarungszeit"
            value={animal.facts.paarungszeit}
          />

          <FactCard
            icon={<Calendar />}
            label="Tragzeit"
            value={`${animal.facts.tragzeit.duration}${
              animal.facts.tragzeit.special
                ? ` · ${animal.facts.tragzeit.special}`
                : ""
            }`}
          />

          <FactCard
            icon={<Leaf />}
            label="Äsungstyp"
            value={animal.facts.nahrung.type}
          />
        </section>

        <section className="space-y-4">
          <InfoBlock title="Setzzeit / Junge">
            {animal.facts.setzzeit.period} · {animal.facts.setzzeit.young}
          </InfoBlock>

          <InfoBlock title="Säugezeit">
            {animal.facts.saeugezeit}
          </InfoBlock>

          {animal.facts.geweihzyklus && (
            <InfoBlock title="Geweihzyklus">
              Wachstum: {animal.facts.geweihzyklus.wachstum}
              <br />
              Fegen: {animal.facts.geweihzyklus.fegen}
              <br />
              Abwurf: {animal.facts.geweihzyklus.abwurf}
            </InfoBlock>
          )}

          {animal.facts.gehoern && (
            <InfoBlock title="Gehörn">
              {animal.facts.gehoern}
            </InfoBlock>
          )}

          {animal.facts.kennzeichen && (
            <InfoBlock title="Kennzeichen">
              {animal.facts.kennzeichen}
            </InfoBlock>
          )}

          <InfoBlock title="Nahrung">
            {animal.facts.nahrung.foods.join(", ")}
          </InfoBlock>

          <InfoBlock title="Natürliche Beutegreifer">
            {animal.facts.beutegreifer.join(", ")}
          </InfoBlock>

          <InfoBlock title="Häufigste Schäden">
            {animal.facts.schaeden.join(", ")}
          </InfoBlock>

          <InfoBlock title="Verbreitung">
            {animal.facts.verbreitung.join(", ")}
          </InfoBlock>

          {animal.facts.lebensraum && (
            <InfoBlock title="Lebensraum">
              {animal.facts.lebensraum.join(", ")}
            </InfoBlock>
          )}
        </section>
      </div>
    </main>
  )
}

function FactCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-3xl border border-stone-800 bg-stone-900 p-5">
      <div className="text-emerald-400 mb-3">{icon}</div>
      <p className="text-stone-500 text-sm mb-1">{label}</p>
      <p className="text-lg font-medium">{value}</p>
    </div>
  )
}

function InfoBlock({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-3xl border border-stone-800 bg-stone-900 p-5">
      <h2 className="text-stone-400 text-sm mb-2">{title}</h2>
      <div className="text-lg leading-relaxed">{children}</div>
    </div>
  )
}
import Link from "next/link"
import { notFound } from "next/navigation"
import { animals } from "@/data/animals"
import { ArrowLeft } from "lucide-react"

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

  if (!animal) notFound()

  return (
    <main className="min-h-screen bg-stone-950 p-6 text-stone-100">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-stone-400 hover:text-stone-100"
        >
          <ArrowLeft size={18} />
          Zurück
        </Link>

        <section className="mb-8">
          <p className="mb-2 text-emerald-400">{animal.category}</p>
          <h1 className="mb-2 text-5xl font-bold">{animal.name}</h1>
          <p className="text-stone-500">{animal.systematik.join(" → ")}</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <InfoBlock title="Gewicht">{animal.gewicht}</InfoBlock>
          <InfoBlock title="Paarungszeit">{animal.paarungszeit}</InfoBlock>
          <InfoBlock title="Tragzeit">{animal.tragzeit}</InfoBlock>
          <InfoBlock title="Setzzeit / Wurfzeit">{animal.setzzeit}</InfoBlock>
          <InfoBlock title="Säugezeit">{animal.saeugezeit}</InfoBlock>
          <InfoBlock title="Nahrung">{animal.nahrung}</InfoBlock>
          <InfoBlock title="Natürliche Beutegreifer">
            {animal.beutegreifer}
          </InfoBlock>
          <InfoBlock title="Verbreitung">{animal.verbreitung}</InfoBlock>
        </section>
      </div>
    </main>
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
      <h2 className="mb-2 text-sm text-stone-400">{title}</h2>
      <div className="text-lg leading-relaxed">{children}</div>
    </div>
  )
}
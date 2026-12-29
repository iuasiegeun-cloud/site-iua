import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero'
import { partenaires } from '../../data/partenairesIntl'

export default function PartenairesIntlPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero title="Nos partenariats internationaux" subtitle="Les établissements partenaires de l’IUA, pays par pays." badge="IUA" breadcrumbs={[{ label: 'International', href: '/international' }, { label: 'Partenariats' }]} bgImage="/assets/amphi-2.jpg" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-12">
        <div className="grid md:grid-cols-2 gap-6">
          {partenaires.map(([pays, liste]) => (
            <section key={pays} className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
              <h2 className="text-xl font-bold text-navy-900 font-display mb-4">{pays}</h2>
              <ul className="space-y-1 text-sm text-gray-700">{liste.map((u) => <li key={u}>{u}</li>)}</ul>
            </section>
          ))}
        </div>
        <p className="text-sm text-gray-600">Les échanges durent un semestre ou un an, en Licence ou Master selon l’accord. <Link to="/international/procedures" className="font-bold text-navy-900 underline">Voir les procédures</Link>.</p>
      </div>
    </div>
  )
}

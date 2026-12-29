import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero'

const partenaires: [string, string[]][] = [
  ['France', ['Université Montpellier 1', 'Université de Clermont Auvergne', 'Université Toulouse 1', 'INU Champollion', 'Université de Rennes 1', 'ISEN Ouest', 'Université de Nantes', 'Université Jean Moulin Lyon 3', 'Universitaires Sans Frontières', 'ESDM']],
  ['Chine', ['Université de Pékin', 'Yunnan University', 'Silk Road International University']],
  ['Canada', ['Université Laurentienne', 'Université du Québec à Trois-Rivières', 'Université du Québec en Outaouais']],
  ['Japon', ['Université de Nagoya']],
  ['Russie', ['Ukhta State Technical University', 'Université d’État Ouchinsky de Iaroslavl', 'Université Patrice Lumumba (Polytechnique)', 'Université de Sosnogorsk']],
  ['États-Unis et Royaume-Uni', ['McNeese State University', 'NCC Education']],
  ['Ghana', ['Marshalls College', 'University for Development Studies', 'University of Cape Coast', 'Accra Institute of Technology', 'Université Methodist']],
  ['Bénin et Nigéria', ['African School of Economics', 'Université de Parakou', 'Université d’Ibadan']],
  ['Bulgarie', ['ESFAM (Sofia)']],
]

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
